export interface PythonSandboxPreset {
  id: string;
  title: string;
  category: string;
  description: string;
  code: string;
  defaultStdin: string;
}

export const PYTHON_SANDBOX_PRESETS: PythonSandboxPreset[] = [
  {
    id: 'variables',
    title: 'Dəyişənlər və f-string',
    category: 'Başlanğıc',
    description: 'Dəyişənlər, məlumat növləri və f-string formatlaması ilə ilk addımlar.',
    defaultStdin: '',
    code: `# Kodera Praktika Laboratoriyası — Dəyişənlər və f-string
telebe_adi = "Aysel"
kurs = "Python Proqramlaşdırma"
tamamlanan_ders = 6
umumi_ders = 20

faiz = (tamamlanan_ders / umumi_ders) * 100

print(f"Salam, {telebe_adi}!")
print(f"Kurs: {kurs}")
print(f"İrəliləyiş: {tamamlanan_ders}/{umumi_ders} ({faiz:.1f}%)")
`,
  },
  {
    id: 'conditions',
    title: 'Şərtlər (if / elif / else)',
    category: 'Başlanğıc',
    description: 'İmtahan balına görə avtomatik qiymət və rəy təyini.',
    defaultStdin: '',
    code: `# Bal əsasında qiymətləndirmə (if / elif / else)
ballar = [95, 82, 68, 45]

for bal in ballar:
    if bal >= 91:
        qiymet = "A (Əla)"
    elif bal >= 81:
        qiymet = "B (Çox yaxşı)"
    elif bal >= 71:
        qiymet = "C (Yaxşı)"
    elif bal >= 51:
        qiymet = "D (Kafi)"
    else:
        qiymet = "F (Təkrar hazırlıq lazımdır)"

    print(f"Bal: {bal:3d} -> {qiymet}")
`,
  },
  {
    id: 'loops',
    title: 'Dövrlər (for və while)',
    category: 'Başlanğıc',
    description: 'for və while dövrləri ilə ədədlərin cəmi və sadə ədəd yoxlanışı.',
    defaultStdin: '',
    code: `# for və while dövrləri ilə praktika
cut_ededler = []
for n in range(1, 21):
    if n % 2 == 0:
        cut_ededler.append(n)

print("1-20 arası cüt ədədlər:", cut_ededler)
print("Cəmi:", sum(cut_ededler))

# while dövrü ilə geriyə sayım
say = 5
geriye = []
while say > 0:
    geriye.append(str(say))
    say -= 1

print("Geriyə sayım:", " -> ".join(geriye), "-> Başla!")
`,
  },
  {
    id: 'functions',
    title: 'Funksiyalar və Rekursiya',
    category: 'Əsaslar',
    description: 'Təkrar istifadə olunan funksiyalar, default parametrlər və rekursiya.',
    defaultStdin: '',
    code: `# Funksiya və rekursiya nümunəsi
def endirimli_qiymet(qiymet: float, endirim_faizi: float = 10.0) -> float:
    return round(qiymet * (1 - endirim_faizi / 100), 2)

def faktorial(n: int) -> int:
    if n <= 1:
        return 1
    return n * faktorial(n - 1)

print("120 AZN (10% endirim):", endirimli_qiymet(120), "AZN")
print("120 AZN (25% endirim):", endirimli_qiymet(120, 25), "AZN")
for k in range(1, 7):
    print(f"{k}! = {faktorial(k)}")
`,
  },
  {
    id: 'collections',
    title: 'Siyahılar və Lüğətlər',
    category: 'Əsaslar',
    description: 'list, dict və list comprehension ilə real məlumat analizi.',
    defaultStdin: '',
    code: `# Tələbə nəticələrinin lüğət və siyahı ilə analizi
telebeler = [
    {"ad": "Elvin", "ballar": [85, 90, 92]},
    {"ad": "Nigar", "ballar": [94, 96, 98]},
    {"ad": "Tural", "ballar": [72, 78, 84]},
]

for telebe in telebeler:
    orta = sum(telebe["ballar"]) / len(telebe["ballar"])
    telebe["orta"] = round(orta, 1)

en_yaxsi = max(telebeler, key=lambda t: t["orta"])
yuksek_neticeler = [t["ad"] for t in telebeler if t["orta"] >= 85]

for t in telebeler:
    print(f"{t['ad']}: orta bal = {t['orta']}")

print("Ən yüksək nəticə:", en_yaxsi["ad"], f"({en_yaxsi['orta']})")
print("85+ bal yığanlar:", ", ".join(yuksek_neticeler))
`,
  },
  {
    id: 'oop',
    title: 'Siniflər və OOP (class)',
    category: 'Orta',
    description: 'Obyektyönümlü proqramlaşdırma: sinif, konstruktor və metodlar.',
    defaultStdin: '',
    code: `# Sadə BankHesabi sinfi (OOP)
class BankHesabi:
    def __init__(self, sahib: str, balans: float = 0.0):
        self.sahib = sahib
        self.balans = balans
        self.emeliyyatlar = []

    def medaxil(self, mebleg: float) -> None:
        if mebleg <= 0:
            raise ValueError("Məbləğ müsbət olmalıdır.")
        self.balans += mebleg
        self.emeliyyatlar.append(f"+{mebleg:.2f} AZN")

    def mexaric(self, mebleg: float) -> bool:
        if mebleg > self.balans:
            self.emeliyyatlar.append(f"Uğursuz çıxarış: {mebleg:.2f} AZN")
            return False
        self.balans -= mebleg
        self.emeliyyatlar.append(f"-{mebleg:.2f} AZN")
        return True

    def hesabat(self) -> str:
        return f"{self.sahib} | Balans: {self.balans:.2f} AZN | Tarixçə: {', '.join(self.emeliyyatlar)}"

hesab = BankHesabi("Leyla Həsənova", 150)
hesab.medaxil(75)
hesab.mexaric(40)
hesab.mexaric(500)
print(hesab.hesabat())
`,
  },
  {
    id: 'interactive-input',
    title: 'İnteraktiv input() Kalkulyator',
    category: 'Praktika',
    description: 'Aşağıdakı "Giriş Məlumatları (stdin)" qutusundakı sətirləri input() ilə oxuyur.',
    defaultStdin: '24\n6\n+\n',
    code: `# input() hər sətiri "Giriş Məlumatları (stdin)" qutusundan ardıcıl oxuyur
a = float(input("Birinci ədədi daxil edin: "))
b = float(input("İkinci ədədi daxil edin: "))
emel = input("Əməliyyat (+, -, *, /): ").strip()

if emel == "+":
    netice = a + b
elif emel == "-":
    netice = a - b
elif emel == "*":
    netice = a * b
elif emel == "/":
    if b == 0:
        raise ZeroDivisionError("Sıfıra bölmək olmaz!")
    netice = a / b
else:
    raise ValueError(f"Naməlum əməliyyat: {emel}")

print(f"Hesablama: {a} {emel} {b} = {netice}")
`,
  },
  {
    id: 'virtual-files',
    title: 'Virtual Fayl İşi (open & json)',
    category: 'Orta',
    description: 'Brauzer yaddaşındakı müvəqqəti fayla (MEMFS) JSON yazıb oxuma nümunəsi.',
    defaultStdin: '',
    code: `# Pyodide virtual fayl sistemində (MEMFS) təhlükəsiz fayl yazma/oxuma
import json

qeydler = [
    {"id": 1, "movzu": "Python dəyişənlər", "status": "tamamlandı"},
    {"id": 2, "movzu": "Funksiyalar və dövrlər", "status": "davam edir"},
]

with open("ders_plani.json", "w", encoding="utf-8") as f:
    json.dump(qeydler, f, ensure_ascii=False, indent=2)

with open("ders_plani.json", "r", encoding="utf-8") as f:
    oxunan = json.load(f)

print(f"Fayldan {len(oxunan)} qeyd oxundu:")
for item in oxunan:
    print(f"  #{item['id']} — {item['movzu']} [{item['status']}]")
`,
  },
];

export const PYTHON_SANDBOX_CAPABILITIES = {
  runtimeLabel: 'Python 3.12 (Pyodide v0.27.5 WebAssembly)',
  supported: [
    'Standart Python 3.12 sintaksisi: dəyişənlər, şərtlər, dövrlər, funksiyalar, siniflər (OOP), generatorlar, dekoratorlar, exception idarəetməsi',
    'Standart kitabxana modulları: math, random, datetime, json, re, collections, itertools, functools, statistics, string, csv, io, pathlib, decimal, unittest',
    'Giriş məlumatları (stdin) qutusu vasitəsilə çoxsətirli input() dəstəyi',
    'Müvəqqəti brauzer yaddaşında (MEMFS) təhlükəsiz open() fayl oxuma/yazma əməliyyatları',
  ],
  limitations: [
    'Server və şəbəkə freymvorkları (fastapi, flask, django, requests, socket) brauzer sandbox mühitində işləmir',
    'Masaüstü GUI (tkinter, PyQt), multiprocessing və sistem əmrləri (subprocess) təhlükəsizlik səbəbindən əlçatan deyil',
    'İcra vaxtı limiti (3–10 san) və maksimum çıxış ölçüsü (10,000 simvol) sonsuz döngülərdən qorunmaq üçün tətbiq olunur',
    'Kod yalnız öz brauzerinizin izolyasiya olunmuş Web Worker mühitində icra olunur — Kodera serverində heç bir tələbə kodu işlədilmir',
  ],
} as const;
