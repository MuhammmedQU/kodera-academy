export interface PythonErrorExplanation {
  errorType: string;
  title: string;
  hint: string;
}

/**
 * Deterministic Azerbaijani error explainer for common Python syntax and runtime errors.
 * Uses zero external APIs or AI tokens — parses standard Python traceback messages directly.
 */
export function explainPythonError(stderr?: string | null): PythonErrorExplanation | null {
  const raw = (stderr ?? '').trim();
  if (!raw) return null;

  if (/IndentationError|TabError/i.test(raw)) {
    return {
      errorType: 'IndentationError',
      title: 'Sətir başı boşluq (indentation) xətası',
      hint: 'Python-da if, for, while, def və class bloklarının daxilindəki sətirlər eyni sayda (4 boşluq) içəridə olmalıdır. "Formatla" düyməsi ilə boşluqları səliqəyə sala bilərsiniz.',
    };
  }

  if (/SyntaxError/i.test(raw)) {
    return {
      errorType: 'SyntaxError',
      title: 'Sintaksis (yazılış) xətası',
      hint: 'Mötərizələrin (), dırnaq işarələrinin ("..." və ya \'...\') bağlandığını və if/for/def sətrlərinin sonunda qoşa nöqtə (:) olduğunu yoxlayın.',
    };
  }

  const nameMatch = raw.match(/NameError:\s*name\s+'([^']+)'\s+is not defined/i);
  if (nameMatch || /NameError/i.test(raw)) {
    const missingName = nameMatch?.[1];
    return {
      errorType: 'NameError',
      title: missingName
        ? `"${missingName}" adlı dəyişən və ya funksiya tapılmadı`
        : 'Tanınmayan ad (NameError)',
      hint: 'Dəyişən və ya funksiya adını istifadə etməzdən əvvəl təyin etdiyinizə, həmçinin böyük/kiçik hərflərin düzgün yazıldığına (məs., print — kiçik hərflə) əmin olun.',
    };
  }

  if (/ZeroDivisionError/i.test(raw)) {
    return {
      errorType: 'ZeroDivisionError',
      title: 'Sıfıra bölmə xətası',
      hint: 'Riyazi əməliyyatda bölən 0 ola bilməz. Bölmə əməliyyatından əvvəl bölənin sıfır olmadığını if şərti ilə yoxlayın.',
    };
  }

  if (/EOFError/i.test(raw)) {
    return {
      errorType: 'EOFError',
      title: 'input() üçün giriş məlumatı çatışmır',
      hint: 'Kodunuz input() çağırır, lakin "Giriş Məlumatları (stdin)" bölməsində kifayət qədər sətir yoxdur. Hər input() çağırışı üçün ayrıca bir sətir daxil edin.',
    };
  }

  if (/TypeError/i.test(raw)) {
    return {
      errorType: 'TypeError',
      title: 'Məlumat növü uyğunsuzluğu (TypeError)',
      hint: 'Fərqli növlər üzərində uyğunsuz əməliyyat edilib (məs., mətn ilə ədədi toplamaq). Lazım olduqda int(), float() və ya str() çevirməsindən istifadə edin.',
    };
  }

  if (/ValueError/i.test(raw)) {
    return {
      errorType: 'ValueError',
      title: 'Yanlış dəyər (ValueError)',
      hint: 'Funksiyaya uyğun olmayan dəyər ötürülüb (məs., int("salam") rəqəmə çevrilə bilməz). Daxil edilən məlumatın formatını yoxlayın.',
    };
  }

  if (/IndexError/i.test(raw)) {
    return {
      errorType: 'IndexError',
      title: 'Siyahı indeksi sərhəddən kənardır',
      hint: 'Python-da indekslər 0-dan başlayır və son element len(siyahi) - 1 indeksindədir. İndeksin siyahının uzunluğundan kiçik olduğunu yoxlayın.',
    };
  }

  if (/KeyError/i.test(raw)) {
    return {
      errorType: 'KeyError',
      title: 'Lüğətdə (dict) açar tapılmadı',
      hint: 'Axtardığınız açar lüğətdə mövcud deyil. Xəta almamaq üçün luget.get("acar", default_deyer) metodundan istifadə edə bilərsiniz.',
    };
  }

  if (/AttributeError/i.test(raw)) {
    return {
      errorType: 'AttributeError',
      title: 'Metod və ya xüsusiyyət tapılmadı',
      hint: 'Çağırılan metod bu məlumat növünə aid deyil və ya adı səhv yazılıb (məs., siyahı üçün .append(), mətn üçün .upper()).',
    };
  }

  if (/RecursionError/i.test(raw)) {
    return {
      errorType: 'RecursionError',
      title: 'Sonsuz rekursiya limiti aşıldı',
      hint: 'Rekursiv funksiyanın dayanma şərtini (base case) yoxlayın — funksiya özünü dayanmadan çağırır.',
    };
  }

  if (/ModuleNotFoundError|ImportError/i.test(raw)) {
    return {
      errorType: 'ImportError',
      title: 'Modul yüklənə bilmədi və ya məhdudlaşdırılıb',
      hint: 'Brauzer Python laboratoriyası Python 3.12 standart kitabxanasını dəstəkləyir (math, random, json, datetime, re, collections və s.). Xarici server/şəbəkə paketləri bu sandbox mühitində işləmir.',
    };
  }

  if (/UnboundLocalError/i.test(raw)) {
    return {
      errorType: 'UnboundLocalError',
      title: 'Lokal dəyişən təyin edilmədən istifadə olunub',
      hint: 'Funksiya daxilində dəyişənə dəyər mənimsətməzdən əvvəl onu oxumağa çalışmısınız.',
    };
  }

  if (/sonsuz döngü|vaxt.*limit/i.test(raw)) {
    return {
      errorType: 'Timeout',
      title: 'İcra vaxtı limiti aşıldı',
      hint: 'Kodda dayanmayan while döngüsü və ya həddindən artıq uzun hesablama ola bilər. Döngü şərtinin hər addımda dəyişdiyini yoxlayın.',
    };
  }

  return null;
}
