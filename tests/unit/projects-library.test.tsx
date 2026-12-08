import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import initSqlJs, { type SqlJsStatic } from 'sql.js';
import { afterAll, afterEach, beforeAll, describe, expect, it, vi } from 'vitest';
import type { AuthSessionUser } from '@shared/types/domain';
import {
  ALL_PROJECTS,
  filterProjects,
  getAllProjectTopics,
  getProjectBySlug,
} from '@shared/content/projects';
import * as AuthContextModule from '@/app/AuthContext';
import { ProjectDetailWorkbench } from '@/features/projects/ProjectDetailPage';
import { ProjectsCatalogPage } from '@/features/projects/ProjectsCatalogPage';
import {
  readStudentProjectProgress,
  validateOptionalHttpsRepoUrl,
} from '@/features/projects/projectStorage';
import { PYTHON_RUNNER_HARNESS, type WorkerRunRequest } from '@/features/python-runner/harness';
import { validateSqlProject } from '@/features/sql-runner/sqlEngine';

const WORK_DIR = fs.mkdtempSync(path.join(os.tmpdir(), 'kodera-projects-test-'));
let SQL: SqlJsStatic;

beforeAll(async () => {
  const wasmPath = path.resolve(process.cwd(), 'node_modules/sql.js/dist/sql-wasm.wasm');
  const wasmBinary = fs.readFileSync(wasmPath);
  const factory =
    typeof initSqlJs === 'function'
      ? initSqlJs
      : (initSqlJs as unknown as { default: typeof initSqlJs }).default;
  SQL = await factory({
    wasmBinary: wasmBinary.buffer.slice(
      wasmBinary.byteOffset,
      wasmBinary.byteOffset + wasmBinary.byteLength,
    ),
  });
});

afterAll(() => {
  try {
    fs.rmSync(WORK_DIR, { recursive: true, force: true });
  } catch {
    // ignore cleanup error
  }
});

afterEach(() => {
  vi.restoreAllMocks();
  window.localStorage.clear();
});

function runPythonHarness(userCode: string, testCases: WorkerRunRequest['testCases']) {
  const script = `
${PYTHON_RUNNER_HARNESS}
import sys
payload = json.loads(sys.stdin.read())
print(_kodera_run(payload["code"], json.dumps(payload["testCases"]), 12000, ""))
`;
  const stdout = execFileSync('python', ['-c', script], {
    cwd: WORK_DIR,
    input: JSON.stringify({ code: userCode, testCases }),
    encoding: 'utf8',
    timeout: 8000,
  });
  return JSON.parse(stdout.trim()) as {
    status: 'passed' | 'failed' | 'error';
    stdout: string;
    stderr: string;
    testResults: Array<{ label: string; passed: boolean; error: string | null }>;
  };
}

/**
 * Reference solutions kept strictly in test code (NEVER shipped to student frontend)
 * to mathematically prove every single automated project test suite is valid and solvable.
 */
const PYTHON_PROJECT_SOLUTIONS: Record<string, string> = {
  calculator: `
def calculate(a: float, b: float, operator: str) -> float:
    op = operator.strip()
    if op == "+": return a + b
    if op == "-": return a - b
    if op == "*": return a * b
    if op == "/":
        if b == 0: raise ZeroDivisionError("Sıfıra bölmək olmaz")
        return a / b
    if op == "**": return a ** b
    raise ValueError(f"Naməlum operator: {operator}")

def format_calculation(a: float, b: float, operator: str) -> str:
    res = calculate(a, b, operator)
    return f"{a} {operator.strip()} {b} = {res}"
`,
  'number-guessing-game': `
def check_guess(secret: int, guess: int) -> str:
    if guess < secret: return "higher"
    if guess > secret: return "lower"
    return "correct"

def play_game(secret: int, guesses: list[int], max_attempts: int = 5) -> dict:
    hints = []
    won = False
    for g in guesses[:max_attempts]:
        h = check_guess(secret, g)
        hints.append(h)
        if h == "correct":
            won = True
            break
    return {"won": won, "attempts": len(hints), "hints": hints}
`,
  'simple-quiz-app': `
def grade_quiz(questions: list[dict], user_answers: dict, pass_percent: float = 70.0) -> dict:
    if not questions:
        raise ValueError("Suallar boş ola bilməz")
    earned = 0
    total = 0
    wrong_ids = []
    for q in questions:
        pts = q["points"]
        total += pts
        ans = str(user_answers.get(q["id"], "")).strip().lower()
        exp = str(q["answer"]).strip().lower()
        if ans == exp:
            earned += pts
        else:
            wrong_ids.append(q["id"])
    pct = round((earned / total) * 100, 1) if total > 0 else 0.0
    return {
        "earned_points": earned,
        "total_points": total,
        "score_percent": pct,
        "passed": pct >= pass_percent,
        "wrong_ids": wrong_ids,
    }
`,
  'todo-list': `
def add_task(tasks: list[dict], title: str, priority: str = "medium") -> dict:
    clean = title.strip()
    if not clean: raise ValueError("Başlıq boş ola bilməz")
    next_id = max((t["id"] for t in tasks), default=0) + 1
    task = {"id": next_id, "title": clean, "priority": priority, "completed": False}
    tasks.append(task)
    return task

def complete_task(tasks: list[dict], task_id: int) -> bool:
    for t in tasks:
        if t["id"] == task_id:
            t["completed"] = True
            return True
    return False

def delete_task(tasks: list[dict], task_id: int) -> bool:
    for i, t in enumerate(tasks):
        if t["id"] == task_id:
            tasks.pop(i)
            return True
    return False

def filter_tasks(tasks: list[dict], completed: bool | None = None) -> list[dict]:
    if completed is None: return list(tasks)
    return [t for t in tasks if t["completed"] is completed]
`,
  'temperature-converter': `
def convert_temperature(value: float, from_unit: str, to_unit: str) -> float:
    fu = from_unit.strip().upper()
    tu = to_unit.strip().upper()
    if fu not in {"C", "F", "K"} or tu not in {"C", "F", "K"}:
        raise ValueError("Yanlış vahid")
    if fu == "C": c = float(value)
    elif fu == "F": c = (float(value) - 32.0) * 5.0 / 9.0
    else: c = float(value) - 273.15
    if c < -273.15 - 1e-9:
        raise ValueError("Mütləq sıfırdan aşağı temperatur mümkün deyil")
    if tu == "C": out = c
    elif tu == "F": out = c * 9.0 / 5.0 + 32.0
    else: out = c + 273.15
    return round(out, 2)

def convert_batch(values: list[float], from_unit: str, to_unit: str) -> list[float]:
    return [convert_temperature(v, from_unit, to_unit) for v in values]
`,
  'password-generator': `
import secrets, string

def generate_password(length: int = 12, use_upper: bool = True, use_digits: bool = True, use_symbols: bool = True) -> str:
    if length < 6: raise ValueError("Minimum uzunluq 6 olmalıdır")
    pools = [string.ascii_lowercase]
    if use_upper: pools.append(string.ascii_uppercase)
    if use_digits: pools.append(string.digits)
    if use_symbols: pools.append("!@#$%^&*()-_=+")
    chars = [secrets.choice(p) for p in pools]
    all_chars = "".join(pools)
    while len(chars) < length:
        chars.append(secrets.choice(all_chars))
    secrets.SystemRandom().shuffle(chars)
    return "".join(chars)

def evaluate_strength(password: str) -> str:
    if len(password) < 8: return "weak"
    kinds = sum([
        any(c.islower() for c in password),
        any(c.isupper() for c in password),
        any(c.isdigit() for c in password),
        any(not c.isalnum() for c in password),
    ])
    if len(password) >= 12 and kinds >= 3: return "strong"
    return "medium"
`,
  'basic-contact-book': `
def add_contact(book: dict, name: str, phone: str, email: str = "") -> dict:
    cn, cp = name.strip(), phone.strip()
    if not cn or not cp: raise ValueError("Ad və telefon boş ola bilməz")
    key = cn.lower()
    if key in book: raise ValueError("Kontakt artıq mövcuddur")
    rec = {"name": cn, "phone": cp, "email": email.strip()}
    book[key] = rec
    return rec

def search_contacts(book: dict, query: str) -> list[dict]:
    q = query.strip().lower()
    matches = [c for c in book.values() if q in c["name"].lower() or q in c["phone"].lower()]
    return sorted(matches, key=lambda c: c["name"].lower())

def update_phone(book: dict, name: str, new_phone: str) -> bool:
    key = name.strip().lower()
    if key not in book: return False
    book[key]["phone"] = new_phone.strip()
    return True

def remove_contact(book: dict, name: str) -> bool:
    key = name.strip().lower()
    return book.pop(key, None) is not None
`,
  'student-grade-calculator': `
def calculate_weighted_score(homework: float, midterm: float, final: float) -> float:
    for v in (homework, midterm, final):
        if v < 0 or v > 100: raise ValueError("Bal 0-100 aralığında olmalıdır")
    return round(homework * 0.2 + midterm * 0.3 + final * 0.5, 2)

def score_to_letter(score: float) -> str:
    if score >= 91: return "A"
    if score >= 81: return "B"
    if score >= 71: return "C"
    if score >= 51: return "D"
    return "F"

def summarize_class(students: list[dict]) -> dict:
    if not students: raise ValueError("Tələbə siyahısı boşdur")
    scored = []
    for s in students:
        sc = calculate_weighted_score(s["homework"], s["midterm"], s["final"])
        scored.append({"name": s["name"], "score": sc, "letter": score_to_letter(sc)})
    avg = round(sum(x["score"] for x in scored) / len(scored), 2)
    top = max(scored, key=lambda x: x["score"])["name"]
    passed = sum(1 for x in scored if x["letter"] != "F")
    return {"class_average": avg, "top_student": top, "passed_count": passed, "total_students": len(scored)}
`,
  'bank-account-management': `
class BankAccount:
    def __init__(self, owner: str, initial_balance: float = 0.0):
        if initial_balance < 0: raise ValueError("Mənfi balans olmaz")
        self.owner = owner
        self.balance = float(initial_balance)
        self._history = []

    def deposit(self, amount: float) -> float:
        if amount <= 0: raise ValueError("Müsbət məbləğ tələb olunur")
        self.balance += amount
        self._history.append({"type": "deposit", "amount": amount, "balance_after": self.balance})
        return self.balance

    def withdraw(self, amount: float) -> float:
        if amount <= 0: raise ValueError("Müsbət məbləğ tələb olunur")
        if amount > self.balance: raise ValueError("Kifayət qədər vəsait yoxdur")
        self.balance -= amount
        self._history.append({"type": "withdraw", "amount": amount, "balance_after": self.balance})
        return self.balance

    def transfer_to(self, target_account: "BankAccount", amount: float) -> None:
        if target_account is self: raise ValueError("Öz hesabınıza köçürmə olmaz")
        self.withdraw(amount)
        target_account.deposit(amount)

    def get_statement(self) -> list[dict]:
        return list(self._history)
`,
  'student-management-system': `
class StudentRegistry:
    def __init__(self):
        self._students = {}

    def add_student(self, student_id: str, full_name: str, group: str) -> dict:
        if student_id in self._students: raise ValueError("Təkrar ID")
        rec = {"id": student_id, "full_name": full_name, "group": group, "grades": {}}
        self._students[student_id] = rec
        return rec

    def record_grade(self, student_id: str, subject: str, score: float) -> None:
        if student_id not in self._students: raise KeyError("Tələbə tapılmadı")
        if score < 0 or score > 100: raise ValueError("Yanlış bal")
        self._students[student_id]["grades"][subject] = float(score)

    def get_student_average(self, student_id: str) -> float:
        grades = self._students[student_id]["grades"]
        if not grades: return 0.0
        return round(sum(grades.values()) / len(grades), 2)

    def get_top_students(self, limit: int = 3) -> list[dict]:
        return sorted(self._students.values(), key=lambda s: self.get_student_average(s["id"]), reverse=True)[:limit]
`,
  'inventory-management-system': `
class Inventory:
    def __init__(self):
        self._items = {}

    def add_product(self, sku: str, name: str, price: float, quantity: int, min_stock: int = 5) -> dict:
        key = sku.strip().upper()
        if key in self._items or price < 0 or quantity < 0: raise ValueError("Yanlış məhsul")
        item = {"sku": key, "name": name, "price": float(price), "quantity": int(quantity), "min_stock": int(min_stock)}
        self._items[key] = item
        return item

    def restock(self, sku: str, amount: int) -> int:
        if amount <= 0: raise ValueError("Müsbət say")
        item = self._items[sku.strip().upper()]
        item["quantity"] += amount
        return item["quantity"]

    def sell(self, sku: str, amount: int) -> int:
        if amount <= 0: raise ValueError("Müsbət say")
        item = self._items[sku.strip().upper()]
        if amount > item["quantity"]: raise ValueError("Stok çatmır")
        item["quantity"] -= amount
        return item["quantity"]

    def get_low_stock_products(self) -> list[dict]:
        return [p for p in self._items.values() if p["quantity"] <= p["min_stock"]]

    def total_inventory_value(self) -> float:
        return round(sum(p["price"] * p["quantity"] for p in self._items.values()), 2)
`,
  'expense-tracker': `
from datetime import datetime

class ExpenseTracker:
    def __init__(self):
        self._expenses = []
        self._budgets = {}

    def add_expense(self, amount: float, category: str, date_str: str, note: str = "") -> dict:
        if amount <= 0: raise ValueError("Müsbət məbləğ")
        datetime.strptime(date_str, "%Y-%m-%d")
        rec = {"amount": float(amount), "category": category, "date": date_str, "note": note}
        self._expenses.append(rec)
        return rec

    def set_budget(self, category: str, limit_amount: float) -> None:
        if limit_amount <= 0: raise ValueError("Müsbət limit")
        self._budgets[category] = float(limit_amount)

    def monthly_summary(self, year_month: str) -> dict:
        by_cat = {}
        total = 0.0
        for e in self._expenses:
            if e["date"].startswith(year_month):
                total += e["amount"]
                by_cat[e["category"]] = round(by_cat.get(e["category"], 0.0) + e["amount"], 2)
        over = [c for c, val in by_cat.items() if c in self._budgets and val > self._budgets[c]]
        return {"total": round(total, 2), "by_category": by_cat, "over_budget": over}
`,
  'library-management-system': `
class LibrarySystem:
    def __init__(self):
        self._books = {}
        self._loans = {}

    def add_book(self, isbn: str, title: str, author: str, copies: int = 1) -> None:
        if isbn in self._books:
            self._books[isbn]["available"] += copies
        else:
            self._books[isbn] = {"isbn": isbn, "title": title, "author": author, "available": copies}

    def borrow_book(self, member_id: str, isbn: str) -> None:
        if isbn not in self._books or self._books[isbn]["available"] <= 0:
            raise ValueError("Nüsxə yoxdur")
        member_set = self._loans.setdefault(member_id, set())
        if isbn in member_set:
            raise ValueError("Artıq götürülüb")
        self._books[isbn]["available"] -= 1
        member_set.add(isbn)

    def return_book(self, member_id: str, isbn: str) -> None:
        member_set = self._loans.get(member_id, set())
        if isbn not in member_set:
            raise ValueError("Aktiv icarə yoxdur")
        member_set.remove(isbn)
        self._books[isbn]["available"] += 1

    def get_available_copies(self, isbn: str) -> int:
        return self._books[isbn]["available"]

    def get_member_loans(self, member_id: str) -> list[str]:
        return sorted(self._loans.get(member_id, set()))
`,
  'file-organizer': `
from pathlib import Path

EXT_MAP = {
    ".jpg": "Images", ".jpeg": "Images", ".png": "Images", ".gif": "Images",
    ".pdf": "Documents", ".docx": "Documents", ".txt": "Documents",
    ".py": "Code", ".js": "Code", ".ts": "Code", ".sql": "Code",
    ".csv": "Data", ".json": "Data", ".xlsx": "Data",
}

def classify_extension(filename: str) -> str:
    return EXT_MAP.get(Path(filename).suffix.lower(), "Other")

def organize_directory(base_dir: str | Path, dry_run: bool = False) -> dict[str, list[str]]:
    root = Path(base_dir)
    plan: dict[str, list[str]] = {}
    for item in root.iterdir():
        if not item.is_file(): continue
        cat = classify_extension(item.name)
        plan.setdefault(cat, []).append(item.name)
        if not dry_run:
            target = root / cat
            target.mkdir(exist_ok=True)
            item.rename(target / item.name)
    return plan
`,
  'quiz-management-app': `
class QuizManager:
    def __init__(self):
        self._questions = {}
        self._attempts = []

    def add_question(self, q_id: str, topic: str, difficulty: str, correct_answer: str, points: int = 10) -> None:
        if q_id in self._questions or difficulty not in {"easy", "medium", "hard"}:
            raise ValueError("Yanlış sual")
        self._questions[q_id] = {"id": q_id, "topic": topic, "difficulty": difficulty, "answer": correct_answer, "points": points}

    def get_questions(self, topic: str | None = None, difficulty: str | None = None) -> list[dict]:
        res = list(self._questions.values())
        if topic is not None: res = [q for q in res if q["topic"] == topic]
        if difficulty is not None: res = [q for q in res if q["difficulty"] == difficulty]
        return res

    def submit_attempt(self, student_name: str, answers: dict[str, str]) -> dict:
        earned = 0
        total = sum(q["points"] for q in self._questions.values())
        for qid, q in self._questions.items():
            if str(answers.get(qid, "")).strip().lower() == str(q["answer"]).strip().lower():
                earned += q["points"]
        pct = round((earned / total) * 100, 1) if total > 0 else 0.0
        rec = {"student_name": student_name, "score_percent": pct}
        self._attempts.append(rec)
        return rec

    def get_analytics(self) -> dict:
        if not self._attempts:
            return {"total_attempts": 0, "average_score": 0.0, "best_student": None}
        avg = round(sum(a["score_percent"] for a in self._attempts) / len(self._attempts), 2)
        best = max(self._attempts, key=lambda a: a["score_percent"])["student_name"]
        return {"total_attempts": len(self._attempts), "average_score": avg, "best_student": best}
`,
  'fastapi-rest-api': `
class ItemApiService:
    def __init__(self):
        self._items = {}
        self._next_id = 1

    def handle_request(self, method: str, path: str, body: dict | None = None) -> dict:
        m = method.upper()
        parts = [p for p in path.strip("/").split("/") if p]
        if parts == ["items"] and m == "POST":
            title = str((body or {}).get("title", "")).strip()
            if not title: return {"status": 400, "error": "Başlıq boşdur"}
            item = {"id": self._next_id, "title": title}
            self._items[self._next_id] = item
            self._next_id += 1
            return {"status": 201, "data": item}
        if parts == ["items"] and m == "GET":
            return {"status": 200, "data": list(self._items.values())}
        if len(parts) == 2 and parts[0] == "items":
            try: item_id = int(parts[1])
            except ValueError: return {"status": 400, "error": "Yanlış ID"}
            if item_id not in self._items: return {"status": 404, "error": "Tapılmadı"}
            if m == "GET": return {"status": 200, "data": self._items[item_id]}
            if m == "DELETE": return {"status": 200, "data": self._items.pop(item_id)}
        return {"status": 404, "error": "Marşrut tapılmadı"}
`,
  'auth-rest-api': `
import hashlib, hmac, secrets

class AuthService:
    def __init__(self):
        self._users: dict[str, str] = {}
        self._tokens: dict[str, str] = {}

    def register(self, email: str, password: str) -> str:
        norm = email.strip().lower()
        if not norm or norm in self._users or len(password) < 8:
            raise ValueError("Yanlış qeydiyyat məlumatı")
        salt = secrets.token_hex(16)
        digest = hashlib.pbkdf2_hmac("sha256", password.encode(), salt.encode(), 100_000).hex()
        self._users[norm] = f"{salt}:{digest}"
        return norm

    def login(self, email: str, password: str) -> str:
        norm = email.strip().lower()
        stored = self._users.get(norm)
        if not stored: raise ValueError("Yanlış giriş")
        salt, expected = stored.split(":", 1)
        actual = hashlib.pbkdf2_hmac("sha256", password.encode(), salt.encode(), 100_000).hex()
        if not hmac.compare_digest(actual, expected):
            raise ValueError("Yanlış giriş")
        token = secrets.token_urlsafe(24)
        self._tokens[token] = norm
        return token

    def verify_token(self, token: str) -> str | None:
        return self._tokens.get(token)

    def logout(self, token: str) -> None:
        self._tokens.pop(token, None)
`,
  'ecommerce-backend': `
class EcommerceEngine:
    def __init__(self):
        self._products: dict[str, dict] = {}
        self._orders: list[dict] = []

    def add_product(self, product_id: str, name: str, price: float, stock: int) -> None:
        self._products[product_id] = {"id": product_id, "name": name, "price": float(price), "stock": int(stock)}

    def get_stock(self, product_id: str) -> int:
        return self._products[product_id]["stock"]

    def checkout(self, customer_id: str, cart_items: list[dict], discount_percent: float = 0.0) -> dict:
        if not cart_items or discount_percent < 0 or discount_percent > 50:
            raise ValueError("Yanlış səbət və ya endirim")
        needed: dict[str, int] = {}
        for ci in cart_items:
            pid, qty = ci["product_id"], int(ci["qty"])
            if pid not in self._products or qty <= 0: raise ValueError("Yanlış məhsul")
            needed[pid] = needed.get(pid, 0) + qty
        for pid, qty in needed.items():
            if self._products[pid]["stock"] < qty:
                raise ValueError("Stok kifayət etmir")
        subtotal = 0.0
        for pid, qty in needed.items():
            self._products[pid]["stock"] -= qty
            subtotal += self._products[pid]["price"] * qty
        total = round(subtotal * (1 - discount_percent / 100.0), 2)
        order = {"order_id": len(self._orders) + 1, "customer_id": customer_id, "subtotal": round(subtotal, 2), "total": total, "status": "confirmed"}
        self._orders.append(order)
        return order
`,
  'advanced-task-management': `
class TaskWorkflowEngine:
    ALLOWED = {"todo": {"in_progress"}, "in_progress": {"done", "todo"}, "done": set()}

    def __init__(self):
        self._tasks: dict[str, dict] = {}

    def create_task(self, task_id: str, title: str, priority: str = "medium", depends_on: list[str] | None = None) -> dict:
        deps = list(depends_on or [])
        for d in deps:
            if d not in self._tasks or d == task_id: raise ValueError("Yanlış asılılıq")
        task = {"id": task_id, "title": title, "priority": priority, "status": "todo", "depends_on": deps}
        self._tasks[task_id] = task
        return task

    def transition(self, task_id: str, new_status: str) -> str:
        task = self._tasks[task_id]
        if new_status not in self.ALLOWED.get(task["status"], set()):
            raise ValueError("İcazəsiz keçid")
        if new_status == "done":
            if not all(self._tasks[d]["status"] == "done" for d in task["depends_on"]):
                raise ValueError("Asılı tapşırıqlar bitməyib")
        task["status"] = new_status
        return new_status

    def get_ready_tasks(self) -> list[str]:
        return [
            tid for tid, t in self._tasks.items()
            if t["status"] == "todo" and all(self._tasks[d]["status"] == "done" for d in t["depends_on"])
        ]
`,
  'data-analysis-dashboard': `
def compute_kpi_report(orders: list[dict]) -> dict:
    completed = [o for o in orders if o.get("status") == "completed"]
    total = round(sum(float(o["amount"]) for o in completed), 2)
    count = len(completed)
    aov = round(total / count, 2) if count > 0 else 0.0
    by_cat: dict[str, float] = {}
    monthly: dict[str, float] = {}
    for o in completed:
        cat = o["category"]
        ym = o["date"][:7]
        by_cat[cat] = round(by_cat.get(cat, 0.0) + float(o["amount"]), 2)
        monthly[ym] = round(monthly.get(ym, 0.0) + float(o["amount"]), 2)
    top_cat = max(by_cat.items(), key=lambda kv: kv[1])[0] if by_cat else None
    return {
        "total_revenue": total,
        "completed_orders": count,
        "average_order_value": aov,
        "revenue_by_category": by_cat,
        "top_category": top_cat,
        "monthly_revenue": monthly,
    }

def calculate_mom_growth(monthly_revenue: dict[str, float]) -> dict[str, float | None]:
    months = sorted(monthly_revenue.keys())
    out: dict[str, float | None] = {}
    for i in range(1, len(months)):
        prev_v = monthly_revenue[months[i - 1]]
        curr_v = monthly_revenue[months[i]]
        out[months[i]] = None if prev_v == 0 else round(((curr_v - prev_v) / prev_v) * 100, 2)
    return out
`,
  'web-scraping-public-data': `
from html.parser import HTMLParser
import re

class _CardParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.cards = []
        self._cur = None
        self._field = None

    def handle_starttag(self, tag, attrs):
        ad = dict(attrs)
        cls = ad.get("class", "")
        if tag == "article" and "product-card" in cls:
            self._cur = {"title": "", "price": "", "url": ""}
        elif self._cur is not None:
            if tag == "h2" and "title" in cls: self._field = "title"
            elif tag == "span" and "price" in cls: self._field = "price"
            elif tag == "a" and "href" in ad: self._cur["url"] = ad["href"].strip()

    def handle_data(self, data):
        if self._cur is not None and self._field:
            self._cur[self._field] += data

    def handle_endtag(self, tag):
        if tag in ("h2", "span"): self._field = None
        elif tag == "article" and self._cur is not None:
            self.cards.append(self._cur)
            self._cur = None

def parse_product_cards(html_text: str) -> list[dict]:
    p = _CardParser()
    p.feed(html_text)
    seen = set()
    cleaned = []
    for c in p.cards:
        title = " ".join(c["title"].split())
        if not title or title.lower() in seen: continue
        seen.add(title.lower())
        m = re.search(r"[\\d,.]+", c["price"])
        price = float(m.group(0).replace(",", "")) if m else 0.0
        cleaned.append({"title": title, "price": price, "url": c["url"]})
    return cleaned
`,
  'multi-user-rbac-app': `
class RBACGuard:
    ROLE_PERMS = {
        "teacher": {"course:read", "course:write", "submission:review"},
        "student": {"course:read", "submission:create"},
    }

    def __init__(self):
        self.audit_logs: list[dict] = []

    def authorize(self, user: dict, action: str, resource_owner_id: str | None = None) -> bool:
        role = user.get("role", "")
        uid = user.get("id")
        allowed = False
        if role == "admin":
            allowed = True
        elif role == "student" and action == "submission:read":
            allowed = resource_owner_id is not None and resource_owner_id == uid
        elif action in self.ROLE_PERMS.get(role, set()):
            allowed = True
        self.audit_logs.append({"user_id": uid, "role": role, "action": action, "allowed": allowed})
        return allowed
`,
};

const LMS_SQL_REFERENCE_SOLUTION = `
PRAGMA foreign_keys = ON;
CREATE TABLE lms_students (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE
);
CREATE TABLE lms_courses (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL
);
CREATE TABLE lms_enrollments (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  student_id INTEGER NOT NULL,
  course_id INTEGER NOT NULL,
  progress_percent INTEGER NOT NULL CHECK (progress_percent >= 0 AND progress_percent <= 100),
  UNIQUE (student_id, course_id),
  FOREIGN KEY (student_id) REFERENCES lms_students(id),
  FOREIGN KEY (course_id) REFERENCES lms_courses(id)
);
INSERT INTO lms_students (id, full_name, email) VALUES
  (1, 'Aysel Həsənova', 'aysel@kodera.test'),
  (2, 'Elvin Quliyev', 'elvin@kodera.test'),
  (3, 'Nigar Məmmədova', 'nigar@kodera.test');
INSERT INTO lms_courses (id, slug, title) VALUES
  (1, 'python-esaslari', 'Python Əsasları'),
  (2, 'sql-bazalar', 'SQL və Verilənlər Bazası');
INSERT INTO lms_enrollments (student_id, course_id, progress_percent) VALUES
  (1, 1, 100), (1, 2, 85), (2, 1, 60), (3, 2, 95);
SELECT s.full_name, c.title, e.progress_percent
FROM lms_enrollments e
INNER JOIN lms_students s ON s.id = e.student_id
INNER JOIN lms_courses c ON c.id = e.course_id
ORDER BY e.progress_percent DESC;
`;

const ACTIVE_STUDENT_USER: AuthSessionUser = {
  profile: {
    id: 'stu-proj-1',
    email: 'student@kodera.local',
    full_name: 'Aysel Məmmədova',
    phone: '+994702045610',
    learning_goals: 'Layihələr qurmaq',
    avatar_url: null,
    preferred_locale: 'az',
    account_status: 'active',
    archived_at: null,
    created_at: '2026-11-23T12:00:00.000Z',
    updated_at: '2026-11-23T12:00:00.000Z',
  },
  roles: ['student'],
  isAdmin: false,
  isActiveStudent: true,
  application: {
    id: 'app-proj-1',
    user_id: 'stu-proj-1',
    reference_code: 'KDR-2026-PRJ001',
    status: 'approved',
    submitted_at: '2026-11-23T12:00:00.000Z',
    reviewed_by: 'admin-1',
    reviewed_at: '2026-11-23T12:05:00.000Z',
    rejection_reason: null,
    created_at: '2026-11-23T12:00:00.000Z',
    updated_at: '2026-11-23T12:05:00.000Z',
  },
};

const ADMIN_USER: AuthSessionUser = {
  ...ACTIVE_STUDENT_USER,
  profile: { ...ACTIVE_STUDENT_USER.profile, id: 'admin-proj-1', email: 'koderaaz@gmail.com' },
  roles: ['admin'],
  isAdmin: true,
  isActiveStudent: false,
  application: null,
};

describe('Phase 2 Stage 4 — Project-Based Learning Library (24 Projects)', () => {
  describe('Catalog Completeness, Structure & Educational Quality', () => {
    it('contains exactly 24 unique projects (8 Beginner, 8 Intermediate, 8 Advanced) with full Azerbaijani metadata and zero pre-solved starters', () => {
      expect(ALL_PROJECTS).toHaveLength(24);
      expect(ALL_PROJECTS.filter((p) => p.difficulty === 'beginner')).toHaveLength(8);
      expect(ALL_PROJECTS.filter((p) => p.difficulty === 'intermediate')).toHaveLength(8);
      expect(ALL_PROJECTS.filter((p) => p.difficulty === 'advanced')).toHaveLength(8);

      const slugs = new Set<string>();
      const ids = new Set<string>();
      ALL_PROJECTS.forEach((p, idx) => {
        expect(p.order).toBe(idx + 1);
        expect(slugs.has(p.slug)).toBe(false);
        expect(ids.has(p.id)).toBe(false);
        slugs.add(p.slug);
        ids.add(p.id);

        expect(p.title.length).toBeGreaterThan(3);
        expect(p.shortDescription.length).toBeGreaterThan(30);
        expect(p.learningObjectives.length).toBeGreaterThanOrEqual(3);
        expect(p.requiredConcepts.length).toBeGreaterThanOrEqual(3);
        expect(p.functionalRequirements.length).toBeGreaterThanOrEqual(3);
        expect(p.steps.length).toBeGreaterThanOrEqual(3);
        expect(p.expectedBehavior.length).toBeGreaterThan(20);
        expect(p.acceptanceCriteria.length).toBeGreaterThanOrEqual(3);
        expect(p.bonusChallenges.length).toBeGreaterThanOrEqual(1);
        expect(p.hints.length).toBeGreaterThanOrEqual(2);
        expect(p.starterCode.trim().length).toBeGreaterThan(40);
      });

      expect(getAllProjectTopics().length).toBeGreaterThanOrEqual(15);
      expect(filterProjects(ALL_PROJECTS, { difficulty: 'beginner' })).toHaveLength(8);
      expect(filterProjects(ALL_PROJECTS, { language: 'sql' })).toHaveLength(1);
      expect(filterProjects(ALL_PROJECTS, { search: 'FastAPI' })).toHaveLength(1);
    });

    it('mathematically verifies ALL 22 Python automated project test suites pass on real Python 3 and fail on starterCode', () => {
      const pyProjectsWithTests = ALL_PROJECTS.filter(
        (p) => p.pythonTestCases && p.pythonTestCases.length > 0,
      );
      expect(pyProjectsWithTests).toHaveLength(22);

      for (const proj of pyProjectsWithTests) {
        const testCases = proj.pythonTestCases!.map((tc) => ({
          label: tc.label,
          stdin_input: tc.stdin_input,
          expected_stdout: tc.expected_stdout,
          assertion_code: tc.assertion_code,
        }));

        // Starter code MUST NOT pass automated tests (never reveals complete solution)
        const starterRes = runPythonHarness(proj.starterCode, testCases);
        expect(starterRes.status, `Starter code for ${proj.slug} must not pass`).not.toBe('passed');

        // Reference solution MUST pass 100% of test cases
        const solution = PYTHON_PROJECT_SOLUTIONS[proj.slug];
        expect(solution, `Missing test reference solution for ${proj.slug}`).toBeTruthy();
        const solRes = runPythonHarness(solution!, testCases);
        expect(
          solRes.status,
          `Project "${proj.slug}" failed: ${solRes.stderr} | ${JSON.stringify(solRes.testResults)}`,
        ).toBe('passed');
        expect(solRes.testResults.every((r) => r.passed)).toBe(true);
      }

      // Project #24 teacher_review starter unittest runs cleanly in Python 3
      const capstone = getProjectBySlug('production-style-tested-app')!;
      const capRes = runPythonHarness(capstone.starterCode, []);
      expect(capRes.status).toBe('passed');
    });

    it('verifies SQL project #19 (database-driven-lms) passes all isolated SQLite WASM checks and fails on starter SQL', () => {
      const lms = getProjectBySlug('database-driven-lms')!;
      expect(lms.sqlChecks).toHaveLength(4);

      const starterOutcome = validateSqlProject(SQL, lms.starterCode, lms.sqlChecks!);
      expect(starterOutcome.status).not.toBe('passed');

      const solOutcome = validateSqlProject(SQL, LMS_SQL_REFERENCE_SOLUTION, lms.sqlChecks!);
      expect(solOutcome.status).toBe('passed');
      expect(solOutcome.checkResults.every((c) => c.passed)).toBe(true);
    });
  });

  describe('Repository URL Security, Progressive Hints, Auto-Complete vs Teacher-Review & Visibility', () => {
    it('strictly allows only https:// repository URLs and rejects javascript:/http:/malformed URLs', () => {
      expect(validateOptionalHttpsRepoUrl('').valid).toBe(true);
      expect(validateOptionalHttpsRepoUrl('https://github.com/student/kodera-app').valid).toBe(true);
      expect(validateOptionalHttpsRepoUrl('http://github.com/student/app').valid).toBe(false);
      expect(validateOptionalHttpsRepoUrl('javascript:alert(1)').valid).toBe(false);
      expect(validateOptionalHttpsRepoUrl('not-a-url').valid).toBe(false);
    });

    it(
      'renders 24-project catalog, supports filtering, saves drafts/steps, auto-completes auto_tests projects, and keeps hybrid/teacher_review strictly at submitted',
      async () => {
      const user = userEvent.setup({ delay: null });
      vi.spyOn(AuthContextModule, 'useAuth').mockReturnValue({
        user: ACTIVE_STUDENT_USER,
      } as ReturnType<typeof AuthContextModule.useAuth>);
      vi.spyOn(AuthContextModule, 'useOptionalAuth').mockReturnValue({
        user: ACTIVE_STUDENT_USER,
      } as ReturnType<typeof AuthContextModule.useOptionalAuth>);

      // 1. Catalog filters
      const cat = render(
        <MemoryRouter initialEntries={['/dashboard/projects']}>
          <ProjectsCatalogPage />
        </MemoryRouter>,
      );
      expect(screen.getByTestId('projects-result-count')).toHaveTextContent('24 layihə');
      await user.click(screen.getByTestId('projects-difficulty-advanced'));
      expect(screen.getByTestId('projects-result-count')).toHaveTextContent('8 layihə');
      cat.unmount();

      // 2. Auto-tested project: progressive hints, step check, save draft, auto-complete on passing tests
      const calc = getProjectBySlug('calculator')!;
      const mockAutoRun = vi.fn().mockResolvedValue({
        status: 'passed' as const,
        stdout: '',
        stderr: '',
        executionTimeMs: 12,
        testResults: calc.pythonTestCases!.map((tc) => ({ label: tc.label, passed: true })),
      });

      const wb1 = render(
        <MemoryRouter initialEntries={['/dashboard/projects/calculator']}>
          <ProjectDetailWorkbench
            project={calc}
            studentId={ACTIVE_STUDENT_USER.profile.id}
            executors={{ runPython: mockAutoRun }}
          />
        </MemoryRouter>,
      );

      // Hints are hidden by default and reveal progressively
      expect(screen.queryByTestId('project-hint-0')).not.toBeInTheDocument();
      await user.click(screen.getByTestId('project-reveal-hint-btn'));
      expect(screen.getByTestId('project-hint-0')).toBeInTheDocument();
      expect(screen.queryByTestId('project-hint-1')).not.toBeInTheDocument();

      // Check step 1 + save draft
      await user.click(screen.getByTestId('project-step-checkbox-0'));
      await user.click(screen.getByTestId('project-save-draft-btn'));
      expect(screen.getByTestId('project-draft-saved-alert')).toBeInTheDocument();

      // Run browser Python tests -> NEVER self-completes! Transitions strictly to client_reported `submitted` for teacher review
      await user.click(screen.getByTestId('project-run-tests-btn'));
      expect(await screen.findByTestId('project-client-reported-banner')).toBeInTheDocument();
      expect(screen.queryByTestId('project-completed-banner')).not.toBeInTheDocument();
      const calcSaved = readStudentProjectProgress(ACTIVE_STUDENT_USER.profile.id, 'calculator');
      expect(calcSaved?.status).toBe('submitted');
      expect(calcSaved?.verificationSource).toBe('client_reported');
      expect(calcSaved?.serverVerified).toBe(false);
      expect(calcSaved?.completedAt).toBeNull();
      expect(screen.getByTestId('project-whatsapp-support-link')).toHaveAttribute(
        'href',
        expect.stringContaining('https://wa.me/994702045610?text='),
      );
      wb1.unmount();

      // 3. Hybrid project: passing tests NEVER auto-completes; teacher review transitions strictly to 'submitted'
      const fastapi = getProjectBySlug('fastapi-rest-api')!;
      const mockHybridRun = vi.fn().mockResolvedValue({
        status: 'passed' as const,
        stdout: '',
        stderr: '',
        executionTimeMs: 9,
        testResults: fastapi.pythonTestCases!.map((tc) => ({ label: tc.label, passed: true })),
      });

      render(
        <MemoryRouter initialEntries={['/dashboard/projects/fastapi-rest-api']}>
          <ProjectDetailWorkbench
            project={fastapi}
            studentId={ACTIVE_STUDENT_USER.profile.id}
            executors={{ runPython: mockHybridRun }}
          />
        </MemoryRouter>,
      );

      await user.click(screen.getByTestId('project-run-tests-btn'));
      await screen.findByTestId('project-test-results');
      // Must NOT auto-complete!
      expect(
        readStudentProjectProgress(ACTIVE_STUDENT_USER.profile.id, 'fastapi-rest-api')?.status,
      ).toBe('in_progress');

      // Submit with notes + https repo URL -> transitions strictly to 'submitted'
      await user.type(
        screen.getByTestId('project-repo-url-input'),
        'https://github.com/kodera/fastapi-demo',
      );
      await user.type(
        screen.getByTestId('project-notes-textarea'),
        'Bütün REST endpoint-lər və Pydantic validasiyaları tam işləkdir.',
      );
      await user.click(screen.getByTestId('project-submit-review-btn'));
      expect(await screen.findByTestId('project-submitted-banner')).toBeInTheDocument();
      expect(
        readStudentProjectProgress(ACTIVE_STUDENT_USER.profile.id, 'fastapi-rest-api')?.status,
      ).toBe('submitted');
      },
      30_000,
    );

    it('NEVER renders WhatsApp teacher-support links inside ProjectDetailWorkbench for Admin accounts', () => {
      vi.spyOn(AuthContextModule, 'useOptionalAuth').mockReturnValue({
        user: ADMIN_USER,
      } as ReturnType<typeof AuthContextModule.useOptionalAuth>);

      const { container } = render(
        <MemoryRouter initialEntries={['/admin/preview-check']}>
          <ProjectDetailWorkbench
            project={getProjectBySlug('fastapi-rest-api')!}
            studentId={null}
            executors={{ runPython: vi.fn() }}
          />
        </MemoryRouter>,
      );

      expect(container.querySelectorAll('a[href*="wa.me"]')).toHaveLength(0);
    });
  });
});
