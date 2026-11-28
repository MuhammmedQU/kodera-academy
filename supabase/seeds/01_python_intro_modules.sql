-- ============================================================================
-- KODERA LMS — Initial Python Course & First Two Public Modules Seed
-- Generated from server/content/initialSeed.ts (Module 1 & Module 2: 8 lessons)
-- Idempotent (ON CONFLICT DO NOTHING). Run AFTER migrations 0001-0006.
-- ============================================================================

BEGIN;

-- 1. Courses
INSERT INTO public.courses (id, slug, locale, title, subtitle, description, learning_objectives, target_audience, programming_language, difficulty, estimated_duration_minutes, sort_order, status, published_at)
VALUES ('10000000-0000-4000-8000-000000000001', 'python-esaslari', 'az', 'Python Proqramlaşdırma — Sıfırdan Başlanğıc', 'Proqramlaşdırmaya heç vaxt başlamayanlar üçün sadə, praktik və ardıcıl Python kursu', 'Bu kurs proqramlaşdırma təcrübəsi olmayan tələbələr üçün hazırlanıb. İlk iki modul tamamilə pulsuzdur: əsas anlayışları, dəyişənləri, məlumat növlərini, istifadəçi ilə dialoqu və şərtləri real məşqlərlə özünüz yazaraq öyrənəcəksiniz.', '["Proqramlaşdırma düşüncə tərzini sıfırdan, heç bir texniki jarqona boğulmadan qazanmaq","Python sintaksisi, dəyişənlər, məlumat növləri, input() və if/elif/else şərtləri ilə sərbəst işləmək","Brauzerdə izolyasiya olunmuş mühitdə real kod yazıb avtomatik testlərlə yoxlamaq","Dövrlər, siyahılar, funksiyalar və praktiki mini-layihələrlə möhkəm təməl qurmaq"]'::jsonb, 'Məktəblilər, tələbələr və proqramlaşdırmaya sıfırdan başlamaq istəyən hər kəs.', 'python', 'beginner', 600, 1, 'published', now())
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.courses (id, slug, locale, title, subtitle, description, learning_objectives, target_audience, programming_language, difficulty, estimated_duration_minutes, sort_order, status, published_at)
VALUES ('10000000-0000-4000-8000-000000000002', 'sql-verilenler-bazasi', 'az', 'SQL və Verilənlər Bazası Əsasları', 'Real layihələrdə məlumatları sorğulamaq, filtrləmək və analiz etmək', 'SQL vasitəsilə cədvəllər, əlaqələr, SELECT/JOIN/GROUP BY sorğuları və verilənlər bazası məntiqini praktik tapşırıqlarla öyrənin.', '["Relasiyalı verilənlər bazalarının necə işlədiyini anlamaq","SELECT, WHERE, ORDER BY, JOIN və aqreqat sorğular yazmaq"]'::jsonb, 'Backend, Data Analytics və proqramlaşdırma öyrənənlər.', 'sql', 'beginner', 420, 2, 'published', now())
ON CONFLICT (id) DO NOTHING;

-- 2. Modules (is_public controlled strictly in DB)
INSERT INTO public.modules (id, course_id, slug, title, description, sort_order, is_public, status)
VALUES ('20000000-0000-4000-8000-000000000001', '10000000-0000-4000-8000-000000000001', 'modul-1-proqramlasdirmaya-ilk-addim', 'Modul 1: Proqramlaşdırmaya İlk Addım', 'Kompüterin təlimatları necə başa düşdüyü, ilk Python kodu (print), dəyişənlər və əsas məlumat növləri (str, int, float).', 1, true, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.modules (id, course_id, slug, title, description, sort_order, is_public, status)
VALUES ('20000000-0000-4000-8000-000000000002', '10000000-0000-4000-8000-000000000001', 'modul-2-proqramin-dusunmesi-ve-unsiyyet', 'Modul 2: Proqramın Düşünməsi və İstifadəçi ilə Ünsiyyət', 'İstifadəçidən məlumat almaq (input), hesablamalar, if/elif/else şərtləri və ilk tam mini-layihə.', 2, true, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.modules (id, course_id, slug, title, description, sort_order, is_public, status)
VALUES ('20000000-0000-4000-8000-000000000005', '10000000-0000-4000-8000-000000000001', 'modul-3-metnler-ve-mentiq', 'Modul 3: Mətnlər, Məntiq və Mürəkkəb Şərtlər', 'Mətnlərlə işləmək (indeks, dilimləmə, metodlar), True/False və məntiqi operatorlar (and, or, not), daxili şərtlər və modul layihəsi.', 3, false, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.modules (id, course_id, slug, title, description, sort_order, is_public, status)
VALUES ('20000000-0000-4000-8000-000000000003', '10000000-0000-4000-8000-000000000001', 'modul-3-dovrler-ve-tekrarlanan-emeliyyatlar', 'Modul 4: Dövrlər (for və while) ilə Təkrarlanan Əməliyyatlar', 'Kod təkrarından qurtulmaq, for və while dövrləri, range(), break/continue, daxili dövrlər və modul layihəsi.', 4, false, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.modules (id, course_id, slug, title, description, sort_order, is_public, status)
VALUES ('20000000-0000-4000-8000-000000000006', '10000000-0000-4000-8000-000000000001', 'modul-5-kolleksiyalar-list-tuple-set-dict', 'Modul 5: Məlumat Kolleksiyaları (list, tuple, set, dict)', 'Siyahılar (list), dilimləmə və siyahı metodları, kortejlər (tuple), çoxluqlar (set), lüğətlər (dict), iç-içə strukturlar və Sinif Jurnalı layihəsi.', 5, false, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.modules (id, course_id, slug, title, description, sort_order, is_public, status)
VALUES ('20000000-0000-4000-8000-000000000007', '10000000-0000-4000-8000-000000000001', 'modul-6-funksiyalar-scope-lambda-rekursiya', 'Modul 6: Funksiyalar, Görünüş Sahəsi və Dekompozisiya', 'def ilə funksiya yaratmaq, parametrlər və arqumentlər (default, keyword), return, görünüş sahəsi (scope), lambda, rekursiya və Sifariş/Çek Sistemi layihəsi.', 6, false, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.modules (id, course_id, slug, title, description, sort_order, is_public, status)
VALUES ('20000000-0000-4000-8000-000000000008', '10000000-0000-4000-8000-000000000001', 'modul-7-modullar-fayllar-ve-xetalar', 'Modul 7: Modullar, Mühit, Fayllarla İş və Xətaların İdarə Edilməsi', 'Standart kitabxana (math, random, json), kompüterdə Python və IDE quraşdırılması, öz modulun, fayllarla iş (with open) və istisnalar (try/except, debugging).', 7, false, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.modules (id, course_id, slug, title, description, sort_order, is_public, status)
VALUES ('20000000-0000-4000-8000-000000000009', '10000000-0000-4000-8000-000000000001', 'modul-8-alqoritmler-ve-oop', 'Modul 8: Əsas Alqoritmlər və Obyekt-Yönümlü Proqramlaşdırma (OOP)', 'Məsələ həlli və əsas alqoritmlər (xətti və ikilik axtarış, sıralama), siniflər (class), obyektlər, __init__, kapsulyasiya, irsiyyət, polimorfizm və Bank Hesabı layihəsi.', 8, false, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.modules (id, course_id, slug, title, description, sort_order, is_public, status)
VALUES ('20000000-0000-4000-8000-000000000010', '10000000-0000-4000-8000-000000000001', 'modul-9-praktik-layiheler-ve-capstone', 'Modul 9: Müasir Python, Praktik Layihələr və Yekun Buraxılış Layihəsi', 'List/Dict Comprehension, enumerate() və zip(), Kontakt Meneceri tətbiqi və bütün kursu birləşdirən Yekun Buraxılış Layihəsi (Capstone).', 9, false, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.modules (id, course_id, slug, title, description, sort_order, is_public, status)
VALUES ('20000000-0000-4000-8000-000000000004', '10000000-0000-4000-8000-000000000002', 'modul-1-sql-giris', 'Modul 1: SQL-ə Giriş və İlk Sorğular', 'Cədvəllər, sətirlər, sütunlar və ilk SELECT sorğusu.', 1, false, 'published')
ON CONFLICT (id) DO NOTHING;

-- 3. Lessons
INSERT INTO public.lessons (id, module_id, slug, title, summary, estimated_minutes, sort_order, status, published_at)
VALUES ('30000000-0000-4000-8000-000000000001', '20000000-0000-4000-8000-000000000001', 'proqramlasdirma-nedir', '1.1 Proqramlaşdırma nədir və kompüter bizi necə başa düşür?', 'Heç bir texniki jarqon olmadan proqramlaşdırmanın mahiyyəti, resept analogiyası və niyə məhz Python-dan başlamağın ən rahat yol olduğu.', 8, 1, 'published', now())
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lessons (id, module_id, slug, title, summary, estimated_minutes, sort_order, status, published_at)
VALUES ('30000000-0000-4000-8000-000000000002', '20000000-0000-4000-8000-000000000001', 'ilk-python-kodu-print', '1.2 İlk Python proqramın: print() ilə ekrana yazmaq', 'Kompüterlə ilk ünsiyyət: print() funksiyası, dırnaq işarələri, ardıcıl sətirlər və başlanğıcda ən çox edilən xətalar.', 12, 2, 'published', now())
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lessons (id, module_id, slug, title, summary, estimated_minutes, sort_order, status, published_at)
VALUES ('30000000-0000-4000-8000-000000000003', '20000000-0000-4000-8000-000000000001', 'deyisenler-variables', '1.3 Məlumatı yadda saxlamaq: Dəyişənlər (Variables)', 'Dəyişənlər niyə lazımdır? Etiketli qutu analogiyası, dəyişən yaratmaq, dəyərini yeniləmək və düzgün adlandırma qaydaları.', 14, 3, 'published', now())
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lessons (id, module_id, slug, title, summary, estimated_minutes, sort_order, status, published_at)
VALUES ('30000000-0000-4000-8000-000000000004', '20000000-0000-4000-8000-000000000001', 'melumat-novleri-metn-ve-reqem', '1.4 Məlumat növləri: Mətn (str), Tam ədəd (int) və Kəsr (float)', 'Niyə "5" + "5" nəticəsi "55", amma 5 + 5 nəticəsi 10 olur? Əsas məlumat növləri və fərqli növləri təhlükəsiz birləşdirmək.', 15, 4, 'published', now())
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lessons (id, module_id, slug, title, summary, estimated_minutes, sort_order, status, published_at)
VALUES ('30000000-0000-4000-8000-000000000005', '20000000-0000-4000-8000-000000000002', 'istifadeciden-melumat-almaq-input', '2.1 İstifadəçidən məlumat almaq: input()', 'Proqramı interaktiv etmək: istifadəçinin adını soruşmaq, cavabı dəyişəndə saxlamaq və fərdi salamlaşma yaratmaq.', 12, 1, 'published', now())
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lessons (id, module_id, slug, title, summary, estimated_minutes, sort_order, status, published_at)
VALUES ('30000000-0000-4000-8000-000000000006', '20000000-0000-4000-8000-000000000002', 'riyazi-emeliyyatlar-ve-cevirmeler', '2.2 Hesablamalar və int() / float() çevirmələri', 'input() həmişə mətn qaytarır! Onu necə ədədə çeviririk və Python-da toplama, çıxma, vurma, bölmə ilə real kalkulyator yazırıq.', 15, 2, 'published', now())
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lessons (id, module_id, slug, title, summary, estimated_minutes, sort_order, status, published_at)
VALUES ('30000000-0000-4000-8000-000000000007', '20000000-0000-4000-8000-000000000002', 'qerar-vermek-if-else', '2.3 Proqramın qərar verməsi: if, elif və else', 'Şərtlər, müqayisə işarələri (==, >, <, >=), Python-da 4 boşluq (indentation) qaydası və real imtahan/balans qərarları.', 16, 3, 'published', now())
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lessons (id, module_id, slug, title, summary, estimated_minutes, sort_order, status, published_at)
VALUES ('30000000-0000-4000-8000-000000000008', '20000000-0000-4000-8000-000000000002', 'modul-2-yekun-mini-layihe', '2.4 Yekun Mini-Layihə: Ağıllı Bilet Qiymət Kalkulyatoru', 'Modul 1 və Modul 2-də öyrəndiyiniz bütün bilikləri birləşdirərək ilk tam funksional Python proqramınızı yazın!', 18, 4, 'published', now())
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lessons (id, module_id, slug, title, summary, estimated_minutes, sort_order, status, published_at)
VALUES ('7c1394dc-7b6f-4279-83d0-20c92fb3c986', '20000000-0000-4000-8000-000000000005', 'metnlerle-isleyirik-indeks-dilim-metodlar', '3.1 Mətnlərlə işləmək: uzunluq, indeks, dilimləmə və metodlar', 'Mətn (str) simvolların sırasıdır. Uzunluğu tapmaq, hərfə nömrə ilə çatmaq, mətnin hissəsini kəsmək, böyük/kiçik hərfə çevirmək və f-string ilə mətn qurmaq.', 30, 1, 'published', now())
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lessons (id, module_id, slug, title, summary, estimated_minutes, sort_order, status, published_at)
VALUES ('00b379dd-9c3a-4f8b-81e4-ab6bc77b18f7', '20000000-0000-4000-8000-000000000005', 'bool-muqayise-ve-mentiqi-operatorlar', '3.2 True/False və məntiqi operatorlar: and, or, not', 'Müqayisənin nəticəsi olan bool dəyərləri, `and`, `or`, `not` ilə şərtləri birləşdirmək, əməliyyat sırası və ən çox rast gəlinən məntiq xətaları.', 30, 2, 'published', now())
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lessons (id, module_id, slug, title, summary, estimated_minutes, sort_order, status, published_at)
VALUES ('f0deb767-b5f8-4df6-8c2e-89a0cb9ca019', '20000000-0000-4000-8000-000000000005', 'daxili-sertler-ve-sertlerin-sirasi', '3.3 Daxili şərtlər və şərtlərin düzgün sırası', 'Şərtin içində şərt yazmaq, daxili `if` ilə `and`-in fərqi, `elif` zəncirinin işləmə qaydası və ən çox rast gəlinən sətir-boşluq (indentation) xətaları.', 30, 3, 'published', now())
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lessons (id, module_id, slug, title, summary, estimated_minutes, sort_order, status, published_at)
VALUES ('56b32236-f321-4088-863f-6a741e0ef6e9', '20000000-0000-4000-8000-000000000005', 'modul-3-layihe-qeydiyyat-yoxlayicisi', '3.4 Modul layihəsi: Qeydiyyat formasının yoxlayıcısı', 'Modul 3-ün layihəsi: istifadəçi adı və parolu yoxlayan proqram. Məsələni addımlara bölmək, qaydaları düzgün sırada yoxlamaq, sərhəd hallarını test etmək.', 40, 4, 'published', now())
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lessons (id, module_id, slug, title, summary, estimated_minutes, sort_order, status, published_at)
VALUES ('30000000-0000-4000-8000-000000000009', '20000000-0000-4000-8000-000000000003', 'for-dovru-giris', '4.1 for dövrü və range(): təkrarlanan işləri avtomatlaşdırmaq', 'for dövrü ilə eyni işi dəfələrlə təkrar etməyi, range() ilə say aralığı yaratmağı, mətnin hərflərini gəzməyi və cəm yığmağı öyrənirik.', 40, 1, 'published', now())
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lessons (id, module_id, slug, title, summary, estimated_minutes, sort_order, status, published_at)
VALUES ('48693cb3-121b-441e-84f6-bb120070f3fd', '20000000-0000-4000-8000-000000000003', 'while-dovru', '4.2 while dövrü: şərt doğru olduqca təkrarla', 'while dövrü ilə şərt doğru qaldıqca kodu təkrar etməyi, sayğac və akkumulyator dövrlərini, input ilə idarə olunan dövrləri və sonsuz dövrdən necə qaçmağı öyrənirik.', 45, 2, 'published', now())
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lessons (id, module_id, slug, title, summary, estimated_minutes, sort_order, status, published_at)
VALUES ('cf17e462-4c6c-4830-89ed-e6cde6b46ce5', '20000000-0000-4000-8000-000000000003', 'break-ve-continue', '4.3 break və continue: dövrü idarə etmək', 'break ilə dövrü vaxtından əvvəl dayandırmağı, continue ilə cari təkrarı atlamağı və while True + break şablonunu öyrənirik.', 35, 3, 'published', now())
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lessons (id, module_id, slug, title, summary, estimated_minutes, sort_order, status, published_at)
VALUES ('e8b69278-0ea1-4876-8579-992a160c2331', '20000000-0000-4000-8000-000000000003', 'ic-ice-dovrler', '4.4 İç-içə dövrlər (nested loops)', 'Dövrün içində dövr yazmağı, xarici və daxili dövr dəyişənlərini izləməyi, print(..., end="") ilə eyni sətirdə çap etməyi və vurma cədvəli/fiqur qurmağı öyrənirik.', 40, 4, 'published', now())
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lessons (id, module_id, slug, title, summary, estimated_minutes, sort_order, status, published_at)
VALUES ('8e76da91-e4d2-45ae-8563-79d7eb3c695a', '20000000-0000-4000-8000-000000000003', 'modul-4-layihe-gizli-eded', '4.5 Modul layihəsi: Gizli ədədi tap oyunu', 'Modul 4-ün yekun layihəsi: while dövrü, sayğac, if/elif/else və break ilə cəhd sayını hesablayan "Gizli ədədi tap" oyunu.', 45, 5, 'published', now())
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lessons (id, module_id, slug, title, summary, estimated_minutes, sort_order, status, published_at)
VALUES ('bfcd68b3-39e2-48ab-8ea3-5301ca11b458', '20000000-0000-4000-8000-000000000006', 'siyahilar-list-yaradilmasi-indeks-elave', '5.1 Siyahılar (list): bir dəyişəndə çoxlu məlumat saxlamaq', 'Siyahı (list) yaratmaq, indekslə elementə çatmaq və onu dəyişmək, append() və pop() ilə element əlavə/silmək, for dövrü ilə siyahını gəzmək.', 35, 1, 'published', now())
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lessons (id, module_id, slug, title, summary, estimated_minutes, sort_order, status, published_at)
VALUES ('07c4692f-ce69-435b-86a6-d4e81136a465', '20000000-0000-4000-8000-000000000006', 'siyahi-emeliyyatlari-dilimleme-metodlar', '5.2 Siyahı əməliyyatları: dilimləmə, split/join, sıralama və yaddaş', 'Siyahını dilimləmək, sum/min/max/sorted funksiyaları, mətni split() ilə siyahıya və siyahını join() ilə mətnə çevirmək, b = a ilə b = a[:] fərqi.', 40, 2, 'published', now())
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lessons (id, module_id, slug, title, summary, estimated_minutes, sort_order, status, published_at)
VALUES ('c91e4d5f-b672-499f-8637-36d54ba8d641', '20000000-0000-4000-8000-000000000006', 'kortejler-tuple-ve-coxluqlar-set', '5.3 Kortejlər (tuple) və Çoxluqlar (set): dəyişməzlik və unikallıq', 'Dəyişməz ardıcıllıq olan tuple və açılış (unpacking) qaydası, təkrarsız elementlər toplusu olan set, add/remove və kəsişmə/birləşmə əməliyyatları.', 35, 3, 'published', now())
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lessons (id, module_id, slug, title, summary, estimated_minutes, sort_order, status, published_at)
VALUES ('39c6f156-3eb5-4564-84ec-a9c105720431', '20000000-0000-4000-8000-000000000006', 'lugetler-dict-acar-deyer', '5.4 Lüğətlər (dict): açar-dəyər cütlükləri ilə işləmək', 'Lüğət (dict) yaratmaq, açar vasitəsilə dəyər oxumaq/yazmaq, get() ilə KeyError-dan qorunmaq, items() ilə dövr qurmaq və tezlik sayğacı şablonu.', 40, 4, 'published', now())
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lessons (id, module_id, slug, title, summary, estimated_minutes, sort_order, status, published_at)
VALUES ('f06ee23c-d08c-44c6-86c0-ebb560b4c723', '20000000-0000-4000-8000-000000000006', 'ic-ice-melumat-strukturlari-ve-modul-5-layihe', '5.5 İç-içə məlumat strukturları və Modul 5 layihəsi: Sinif Jurnalı', 'Lüğətlərdən ibarət siyahılar, siyahı saxlayan lüğətlər, zəncirvari indeksləmə və Modul 5-in yekun layihəsi (Sinif Jurnalı analitikası).', 45, 5, 'published', now())
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lessons (id, module_id, slug, title, summary, estimated_minutes, sort_order, status, published_at)
VALUES ('a736ad27-b438-4985-811f-c907175a9c53', '20000000-0000-4000-8000-000000000007', 'funksiyalar-def-parametr-return', '6.1 Funksiyalar: def, parametrlər və return', 'def ilə funksiya yaratmaq, parametr qəbul etmək, return ilə nəticə qaytarmaq və print() ilə return arasındakı həlledici fərq.', 35, 1, 'published', now())
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lessons (id, module_id, slug, title, summary, estimated_minutes, sort_order, status, published_at)
VALUES ('76629bce-8a61-477f-854d-58829604ed2a', '20000000-0000-4000-8000-000000000007', 'arqumentler-movqe-acar-soz-default', '6.2 Parametrlər və arqumentlər: mövqe, açar-söz (keyword) və default dəyərlər', 'Mövqeyə və ada görə arqument ötürmək, susmaya görə (default) parametr dəyərləri və bir funksiyadan kortejlə bir neçə dəyər qaytarmaq.', 35, 2, 'published', now())
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lessons (id, module_id, slug, title, summary, estimated_minutes, sort_order, status, published_at)
VALUES ('dda1b341-54a6-431b-8114-6f301103d532', '20000000-0000-4000-8000-000000000007', 'deyisen-gorunus-sahesi-scope-lambda-rekursiya', '6.3 Görünüş sahəsi (scope), lambda funksiyaları və rekursiya', 'Lokal və qlobal dəyişənlər (scope), birsətirli lambda funksiyalar (sorted/key ilə) və funksiyanın öz-özünü çağırması (rekursiya və baza halı).', 40, 3, 'published', now())
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lessons (id, module_id, slug, title, summary, estimated_minutes, sort_order, status, published_at)
VALUES ('0939359d-2dc2-4c37-8c05-2c883e8ae159', '20000000-0000-4000-8000-000000000007', 'modul-6-layihe-funksional-cek-hesablayici', '6.4 Modul 6 layihəsi: Funksiyalarla Ağıllı Sifariş və Çek Sistemi', 'Böyük məsələni kiçik funksiyalara bölmək (dekompozisiya): ara cəm, endirim və yekun çek funksiyalarından ibarət modul layihəsi.', 40, 4, 'published', now())
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lessons (id, module_id, slug, title, summary, estimated_minutes, sort_order, status, published_at)
VALUES ('f09bc33c-1378-4d4e-8207-a0a4a5d3e8b2', '20000000-0000-4000-8000-000000000008', 'modullar-import-standart-kitabxana', '7.1 Modullar, import və Python Standart Kitabxanası (math, random, json)', 'import və from ... import sintaksisi, math ilə riyazi funksiyalar, random ilə təsadüfi seçim, json ilə məlumat mübadiləsi.', 35, 1, 'published', now())
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lessons (id, module_id, slug, title, summary, estimated_minutes, sort_order, status, published_at)
VALUES ('d9953ab3-50c9-436b-8d9d-4058016a683f', '20000000-0000-4000-8000-000000000008', 'python-qurasdirilmasi-ide-ve-oz-modulun', '7.2 Kompüterdə Python quraşdırılması, IDE (VS Code) və öz modulunu yaratmaq', 'Python-u rəsmi saytdan quraşdırmaq (Add to PATH), VS Code və terminal ilə .py faylı işə salmaq, çoxfayllı layihə və if __name__ == "__main__": qaydası.', 30, 2, 'published', now())
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lessons (id, module_id, slug, title, summary, estimated_minutes, sort_order, status, published_at)
VALUES ('d80d93f2-7ac2-4b11-8b37-e53b6b97a721', '20000000-0000-4000-8000-000000000008', 'fayllarla-islemek-open-with-oxuma-yazma', '7.3 Fayllarla işləmək: with open(), oxuma ("r"), yazma ("w") və əlavə etmə ("a")', 'with open(..., encoding="utf-8") ilə mətn fayllarını təhlükəsiz yaratmaq, yazmaq ("w"), sonuna əlavə etmək ("a") və sətirbəsətir oxumaq ("r").', 35, 3, 'published', now())
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lessons (id, module_id, slug, title, summary, estimated_minutes, sort_order, status, published_at)
VALUES ('836541dc-2af9-405c-8cce-a08056293b66', '20000000-0000-4000-8000-000000000008', 'istisnalar-try-except-ve-debugging', '7.4 İstisnalar (try / except), xəta mesajlarını oxumaq və Debugging', 'Sintaksis, icra (runtime) və məntiq xətaları; try / except / else / finally ilə proqramın çökməsinin qarşısını almaq və sistemli sazlama (debugging).', 40, 4, 'published', now())
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lessons (id, module_id, slug, title, summary, estimated_minutes, sort_order, status, published_at)
VALUES ('cc7ef8e3-7799-4b19-863e-bc37351d1ed7', '20000000-0000-4000-8000-000000000009', 'esas-alqoritmler-ve-mesele-helli', '8.1 Əsas alqoritmlər və məsələ həlli: xətti/ikilik axtarış və sürət düşüncəsi', 'Məsələ həlli metodologiyası, xətti axtarış (linear search), sıralı siyahıda ikilik axtarış (binary search), sadə seçmə sıralaması (selection sort) və addım sayı müqayisəsi.', 40, 1, 'published', now())
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lessons (id, module_id, slug, title, summary, estimated_minutes, sort_order, status, published_at)
VALUES ('af185990-e820-4be7-8bcd-d027d6f01b3a', '20000000-0000-4000-8000-000000000009', 'oop-sinifler-obyektler-init-metodlar', '8.2 Obyekt-Yönümlü Proqramlaşdırma (OOP): Sinif (class), Obyekt, __init__ və Metodlar', 'class ilə sinif (çertyoj) yaratmaq, __init__ konstruktoru, self anlayışı, atributlar və metodlarla real obyektləri modelləşdirmək.', 45, 2, 'published', now())
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lessons (id, module_id, slug, title, summary, estimated_minutes, sort_order, status, published_at)
VALUES ('f152ea55-eb86-41e8-810e-186b49715853', '20000000-0000-4000-8000-000000000009', 'oop-kapsulyasiya-irsiyyet-polimorfizm', '8.3 Kapsulyasiya, İrsiyyət (Inheritance), Polimorfizm və Modul 8 Bank Layihəsi', 'Kapsulyasiya (_gizli atributlar və qoruyucu metodlar), __str__ metodu, irsiyyət (super().__init__), polimorfizm və Modul 8 Bank Hesabı Sistemi layihəsi.', 45, 3, 'published', now())
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lessons (id, module_id, slug, title, summary, estimated_minutes, sort_order, status, published_at)
VALUES ('f004b955-e99f-4ba7-8d0c-1d2e4ba808dd', '20000000-0000-4000-8000-000000000010', 'muasir-python-comprehension-enumerate-zip', '9.1 Müasir Python üsulları: List/Dict Comprehension, enumerate() və zip()', 'Siyahı və lüğət qurmağın birsətirli (comprehension) sintaksisi, enumerate() ilə həm indeks həm dəyər almaq, zip() ilə iki siyahını paralel gəzmək.', 35, 1, 'published', now())
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lessons (id, module_id, slug, title, summary, estimated_minutes, sort_order, status, published_at)
VALUES ('8f9724fb-4a5f-490e-8e91-e8e0200cda69', '20000000-0000-4000-8000-000000000010', 'praktik-layihe-kontakt-meneceri', '9.2 Praktik Layihə: Kontakt və Telefon Kitabçası Meneceri (CRUD + JSON Fayl)', 'Əlavə etmə, axtarış, silmə, siyahılama və JSON faylında qalıcı saxlama funksiyalarından ibarət tam Kontakt Meneceri layihəsi.', 45, 2, 'published', now())
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lessons (id, module_id, slug, title, summary, estimated_minutes, sort_order, status, published_at)
VALUES ('72d3749e-1548-47eb-8db8-320acb242789', '20000000-0000-4000-8000-000000000010', 'yekun-buraxilis-layihesi-capstone', '9.3 Yekun Buraxılış Layihəsi (Capstone): Kodera Akademiya İdarəetmə və Analitika Sistemi', 'Bütün kursu (dəyişənlər, şərtlər, dövrlər, kolleksiyalar, funksiyalar, try/except və OOP sinifləri) birləşdirən Yekun Buraxılış Layihəsi.', 60, 3, 'published', now())
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lessons (id, module_id, slug, title, summary, estimated_minutes, sort_order, status, published_at)
VALUES ('30000000-0000-4000-8000-000000000010', '20000000-0000-4000-8000-000000000004', 'select-sorgusu', '1.1 SELECT sorğusu ilə məlumat oxumaq', 'Yalnız SQL kursu təyin olunmuş tələbələr üçün məhdud dərs.', 12, 1, 'published', now())
ON CONFLICT (id) DO NOTHING;

-- 4. Exercises, Admin-only Reference Solutions & Test Cases
INSERT INTO public.exercises (id, lesson_id, locale, title, instructions, programming_language, starter_code, hints, execution_mode, time_limit_ms, max_output_chars, status)
VALUES ('40000000-0000-4000-8000-000000000001', '30000000-0000-4000-8000-000000000002', 'az', 'İlk salamlaşma proqramını yaz', 'print() əmrindən istifadə edərək ekrana dəqiq olaraq iki sətir çıxarın: 1-ci sətirdə "Salam, Kodera!", 2-ci sətirdə isə "Python öyrənirəm!" yazılsın.', 'python', '# 1-ci sətir: Salam, Kodera!
print("")

# 2-ci sətir: Python öyrənirəm!
', '["Hər yeni sətir üçün ayrıca print(\"...\") yazmaq kifayətdir.","Böyük/kiçik hərflərə, vergülə və nida işarəsinə diqqət edin."]'::jsonb, 'pyodide_worker', 3000, 10000, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_solutions (exercise_id, solution_code) VALUES ('40000000-0000-4000-8000-000000000001', 'print("Salam, Kodera!")
print("Python öyrənirəm!")
') ON CONFLICT (exercise_id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('41000000-0000-4000-8000-000000000001', '40000000-0000-4000-8000-000000000001', 'Hər iki salamlaşma sətri düzgün çap olunmalıdır', '', 'Salam, Kodera!
Python öyrənirəm!', NULL, false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercises (id, lesson_id, locale, title, instructions, programming_language, starter_code, hints, execution_mode, time_limit_ms, max_output_chars, status)
VALUES ('40000000-0000-4000-8000-000000000002', '30000000-0000-4000-8000-000000000003', 'az', 'Tələbə kartı dəyişənləri', 'ad adlı dəyişənə "Murad", seher adlı dəyişənə "Bakı" yazın. Sonra print() ilə ekrana "Murad - Bakı" çıxarın.', 'python', '# Dəyişənləri yaradın
ad = ""
seher = ""

# Ekrana çıxarın
', '["ad = \"Murad\" və seher = \"Bakı\" yazaraq iki dəyişən yaradın.","print(ad, \"-\", seher) yazdıqda Python aralarına avtomatik boşluq qoyur."]'::jsonb, 'pyodide_worker', 3000, 10000, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_solutions (exercise_id, solution_code) VALUES ('40000000-0000-4000-8000-000000000002', 'ad = "Murad"
seher = "Bakı"
print(ad, "-", seher)
') ON CONFLICT (exercise_id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('41000000-0000-4000-8000-000000000002', '40000000-0000-4000-8000-000000000002', 'ad və seher dəyişənləri düzgün təyin edilməli və "Murad - Bakı" çap olunmalıdır', '', 'Murad - Bakı', 'assert ad == "Murad" and seher == "Bakı"', false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercises (id, lesson_id, locale, title, instructions, programming_language, starter_code, hints, execution_mode, time_limit_ms, max_output_chars, status)
VALUES ('40000000-0000-4000-8000-000000000003', '30000000-0000-4000-8000-000000000004', 'az', 'Alış-veriş hesabını hesabla', 'defter_qiymeti dəyişəninə 2.5 (kəsr ədəd), say dəyişəninə 4 (tam ədəd) yazın. cemi dəyişənində onların hasilini hesablayın və ekrana "Cəmi: 10.0 AZN" çıxarın.', 'python', 'defter_qiymeti = 2.5
say = 4
# cemi dəyişənini hesablayın və çap edin
', '["Vurma əməliyyatı üçün * işarəsindən istifadə olunur: cemi = defter_qiymeti * say","Mətnlə ədədi yan-yana çap etməyin ən sadə yolu vergüldür: print(\"Cəmi:\", cemi, \"AZN\")"]'::jsonb, 'pyodide_worker', 3000, 10000, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_solutions (exercise_id, solution_code) VALUES ('40000000-0000-4000-8000-000000000003', 'defter_qiymeti = 2.5
say = 4
cemi = defter_qiymeti * say
print("Cəmi:", cemi, "AZN")
') ON CONFLICT (exercise_id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('41000000-0000-4000-8000-000000000003', '40000000-0000-4000-8000-000000000003', 'cemi 10.0 olmalı və ekrana "Cəmi: 10.0 AZN" çıxmalıdır', '', 'Cəmi: 10.0 AZN', 'assert cemi == 10.0', false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercises (id, lesson_id, locale, title, instructions, programming_language, starter_code, hints, execution_mode, time_limit_ms, max_output_chars, status)
VALUES ('40000000-0000-4000-8000-000000000004', '30000000-0000-4000-8000-000000000005', 'az', 'Fərdi salamlaşma proqramı', 'input() ilə istifadəçinin adını oxuyub `ad` dəyişəninə yazın. Sonra ekrana "Xoş gəldin, <ad>!" formatında salamlaşma çıxarın (məs., ad "Ləman" olduqda "Xoş gəldin, Ləman!").', 'python', '# İstifadəçidən adı oxuyun
ad = input()

# Aşağıda salamlaşmanı çap edin
', '["input() çağırışında əlavə sual mətni yazmayın ki, çıxış dəqiq uyğun gəlsin.","Mətnləri boşluq olmadan nida işarəsi ilə birləşdirmək üçün: print(\"Xoş gəldin, \" + ad + \"!\")"]'::jsonb, 'pyodide_worker', 3000, 10000, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_solutions (exercise_id, solution_code) VALUES ('40000000-0000-4000-8000-000000000004', 'ad = input()
print("Xoş gəldin, " + ad + "!")
') ON CONFLICT (exercise_id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('41000000-0000-4000-8000-000000000004', '40000000-0000-4000-8000-000000000004', 'Ləman daxil edildikdə "Xoş gəldin, Ləman!" çıxmalıdır', 'Ləman', 'Xoş gəldin, Ləman!', NULL, false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('41000000-0000-4000-8000-000000000005', '40000000-0000-4000-8000-000000000004', 'Orxan daxil edildikdə "Xoş gəldin, Orxan!" çıxmalıdır', 'Orxan', 'Xoş gəldin, Orxan!', NULL, false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercises (id, lesson_id, locale, title, instructions, programming_language, starter_code, hints, execution_mode, time_limit_ms, max_output_chars, status)
VALUES ('40000000-0000-4000-8000-000000000005', '30000000-0000-4000-8000-000000000006', 'az', 'Yaş hesablama kalkulyatoru', 'İstifadəçidən doğum ilini `input()` ilə alın, `int()` ilə tam ədədə çevirin və 2026-cı ildəki yaşını (`2026 - dogum_ili`) hesablayıb yalnız rəqəmi çap edin.', 'python', 'dogum_ili = int(input())
# Yaşı hesablayıb çap edin
', '["int(input()) daxil edilən mətni dərhal tam ədədə çevirir.","yas = 2026 - dogum_ili yazın və print(yas) ilə çap edin."]'::jsonb, 'pyodide_worker', 3000, 10000, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_solutions (exercise_id, solution_code) VALUES ('40000000-0000-4000-8000-000000000005', 'dogum_ili = int(input())
yas = 2026 - dogum_ili
print(yas)
') ON CONFLICT (exercise_id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('41000000-0000-4000-8000-000000000006', '40000000-0000-4000-8000-000000000005', '2006 daxil edildikdə 20 çıxmalıdır', '2006', '20', NULL, false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('41000000-0000-4000-8000-000000000007', '40000000-0000-4000-8000-000000000005', '2000 daxil edildikdə 26 çıxmalıdır', '2000', '26', NULL, false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercises (id, lesson_id, locale, title, instructions, programming_language, starter_code, hints, execution_mode, time_limit_ms, max_output_chars, status)
VALUES ('40000000-0000-4000-8000-000000000006', '30000000-0000-4000-8000-000000000007', 'az', 'İmtahan nəticəsi yoxlayıcısı', 'İstifadəçidən imtahan balını (`int(input())`) oxuyun. Əgər bal 51 və ya daha yüksəkdirsə (`bal >= 51`), ekrana "Keçdiniz", əks halda "Yenidən cəhd edin" yazdırın.', 'python', 'bal = int(input())

# if və else ilə yoxlayın
', '["Şərtin sonunda iki nöqtə (:) qoymağı unutmayın: if bal >= 51:","if və else altındakı print() sətri 4 boşluq içəridən başlamalıdır (redaktorda Tab düyməsi adətən bunu edir)."]'::jsonb, 'pyodide_worker', 3000, 10000, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_solutions (exercise_id, solution_code) VALUES ('40000000-0000-4000-8000-000000000006', 'bal = int(input())
if bal >= 51:
    print("Keçdiniz")
else:
    print("Yenidən cəhd edin")
') ON CONFLICT (exercise_id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('41000000-0000-4000-8000-000000000008', '40000000-0000-4000-8000-000000000006', '75 bal -> "Keçdiniz"', '75', 'Keçdiniz', NULL, false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('41000000-0000-4000-8000-000000000009', '40000000-0000-4000-8000-000000000006', '51 bal (sərhəd dəyər) -> "Keçdiniz"', '51', 'Keçdiniz', NULL, false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('41000000-0000-4000-8000-000000000010', '40000000-0000-4000-8000-000000000006', '40 bal -> "Yenidən cəhd edin"', '40', 'Yenidən cəhd edin', NULL, false, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercises (id, lesson_id, locale, title, instructions, programming_language, starter_code, hints, execution_mode, time_limit_ms, max_output_chars, status)
VALUES ('40000000-0000-4000-8000-000000000007', '30000000-0000-4000-8000-000000000008', 'az', 'Mini-Layihə: Ağıllı Bilet Qiymət Kalkulyatoru', 'Kino zalı üçün bilet proqramı yazın. 1-ci input: yaş (`int`), 2-ci input: bilet sayı (`int`). Qayda: yaş < 12 olarsa 1 bilet 5 AZN; 12 <= yaş < 65 olarsa 10 AZN; yaş >= 65 olarsa 6 AZN. Ümumi məbləği hesablayıb "Ödəniş: <məbləğ> AZN" çap edin.', 'python', 'yas = int(input())
say = int(input())

# 1) Yaşa görə bir biletin qiymətini tapın
# 2) Ümumi məbləği hesablayıb "Ödəniş: <məbləğ> AZN" çap edin
', '["if yas < 12: qiymet = 5 / elif yas < 65: qiymet = 10 / else: qiymet = 6","Sonra cem = qiymet * say hesablayıb print(\"Ödəniş:\", cem, \"AZN\") yazın."]'::jsonb, 'pyodide_worker', 3000, 10000, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_solutions (exercise_id, solution_code) VALUES ('40000000-0000-4000-8000-000000000007', 'yas = int(input())
say = int(input())

if yas < 12:
    qiymet = 5
elif yas < 65:
    qiymet = 10
else:
    qiymet = 6

cem = qiymet * say
print("Ödəniş:", cem, "AZN")
') ON CONFLICT (exercise_id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('41000000-0000-4000-8000-000000000011', '40000000-0000-4000-8000-000000000007', 'Uşaq (8 yaş, 2 bilet) -> "Ödəniş: 10 AZN"', '8
2', 'Ödəniş: 10 AZN', NULL, false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('41000000-0000-4000-8000-000000000012', '40000000-0000-4000-8000-000000000007', 'Gənc/Böyük (25 yaş, 3 bilet) -> "Ödəniş: 30 AZN"', '25
3', 'Ödəniş: 30 AZN', NULL, false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('41000000-0000-4000-8000-000000000013', '40000000-0000-4000-8000-000000000007', 'Yaşlı (70 yaş, 2 bilet) -> "Ödəniş: 12 AZN"', '70
2', 'Ödəniş: 12 AZN', NULL, false, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercises (id, lesson_id, locale, title, instructions, programming_language, starter_code, hints, execution_mode, time_limit_ms, max_output_chars, status)
VALUES ('a3548b3c-cb30-471f-8d7d-7c7c2112f0e2', '7c1394dc-7b6f-4279-83d0-20c92fb3c986', 'az', 'Birinci hərf, sonuncu hərf, uzunluq', 'İstifadəçidən bir söz oxuyun (`input()`, sual mətni yazmayın). Üç sətirdə çap edin: sözün birinci hərfi, sonuncu hərfi və uzunluğu.', 'python', 'soz = input()

# 1-ci hərf, sonuncu hərf, uzunluq (3 ayrı print)
', '["Birinci simvolun indeksi 0-dır.","Sonuncu simvol üçün `soz[-1]` yazın, `len()` isə uzunluğu verir."]'::jsonb, 'pyodide_worker', 4000, 10000, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_solutions (exercise_id, solution_code) VALUES ('a3548b3c-cb30-471f-8d7d-7c7c2112f0e2', 'soz = input()
print(soz[0])
print(soz[-1])
print(len(soz))') ON CONFLICT (exercise_id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('d2bb0e66-2ef8-4ae2-8dc9-c75887b0b04d', 'a3548b3c-cb30-471f-8d7d-7c7c2112f0e2', 'Kodera → K, a, 6', 'Kodera', 'K
a
6', NULL, false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('f5d3ee01-fa66-465f-8a24-2b5660ec8fd7', 'a3548b3c-cb30-471f-8d7d-7c7c2112f0e2', 'Salam → S, m, 5', 'Salam', 'S
m
5', NULL, false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('50ae3f7f-07ef-4ce7-8676-81b4ead01f0f', 'a3548b3c-cb30-471f-8d7d-7c7c2112f0e2', 'tək hərf: x → x, x, 1', 'x', 'x
x
1', NULL, true, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercises (id, lesson_id, locale, title, instructions, programming_language, starter_code, hints, execution_mode, time_limit_ms, max_output_chars, status)
VALUES ('f8f27bed-d88e-48a0-8fcb-0e1c9bc4484f', '7c1394dc-7b6f-4279-83d0-20c92fb3c986', 'az', 'Adı səliqəyə sal', 'İstifadəçi adı qarışıq hərflərlə və başda/sonda boşluqlarla yaza bilər, məsələn `  eLNUR  `. Adı oxuyun, boşluqları silin və yalnız birinci hərfi böyük, qalanını kiçik edib çap edin (`Elnur`).', 'python', 'ad = input()

# Boşluqları silin, birinci hərfi böyük, qalanı kiçik
', '["Əvvəl `ad = ad.strip()`. Metodun nəticəsini dəyişənə yazmağı unutmayın.","Birinci hərf: `ad[0].upper()`, qalanı: `ad[1:].lower()`. İkisini `+` ilə birləşdirin."]'::jsonb, 'pyodide_worker', 4000, 10000, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_solutions (exercise_id, solution_code) VALUES ('f8f27bed-d88e-48a0-8fcb-0e1c9bc4484f', 'ad = input()
ad = ad.strip()
duzgun_ad = ad[0].upper() + ad[1:].lower()
print(duzgun_ad)') ON CONFLICT (exercise_id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('7d9e0dc2-2834-484f-81f2-be20ff74b2e6', 'f8f27bed-d88e-48a0-8fcb-0e1c9bc4484f', '  eLNUR  → Elnur', '  eLNUR  ', 'Elnur', NULL, false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('d1f06153-25f9-475a-8a86-eaf3aedda89d', 'f8f27bed-d88e-48a0-8fcb-0e1c9bc4484f', 'aysel → Aysel', 'aysel', 'Aysel', NULL, false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('22b89a7e-bfc2-420c-82eb-d27779ffec6f', 'f8f27bed-d88e-48a0-8fcb-0e1c9bc4484f', 'ORXAN → Orxan', 'ORXAN', 'Orxan', NULL, true, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercises (id, lesson_id, locale, title, instructions, programming_language, starter_code, hints, execution_mode, time_limit_ms, max_output_chars, status)
VALUES ('50ae5767-cb36-4ee3-8dc9-a75ad9b4963d', '7c1394dc-7b6f-4279-83d0-20c92fb3c986', 'az', 'Tarixi hissələrə ayır', 'İstifadəçi tarixi `GG.AA.İİİİ` formatında yazır, məsələn `27.11.2026`. Dilimləmə ilə gün, ay və ili ayırın və `Gün: 27, Ay: 11, İl: 2026` formatında çap edin. Tarix həmişə bu formatdadır (gün və ay 2 rəqəmlidir).', 'python', 'tarix = input()

# gun, ay, il dəyişənlərini dilimləmə ilə tapın və çap edin
', '["Simvolları indekslərlə yazın: 2-ci və 5-ci indekslər nöqtədir.","Gün `tarix[0:2]`-dir. Ay və ili özünüz tapın; ilin sonuna qədər getmək üçün `[6:]` kifayətdir."]'::jsonb, 'pyodide_worker', 4000, 10000, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_solutions (exercise_id, solution_code) VALUES ('50ae5767-cb36-4ee3-8dc9-a75ad9b4963d', 'tarix = input()
gun = tarix[0:2]
ay = tarix[3:5]
il = tarix[6:]
print(f"Gün: {gun}, Ay: {ay}, İl: {il}")') ON CONFLICT (exercise_id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('2a9111a3-0df8-4ec5-80d6-76994076b0cf', '50ae5767-cb36-4ee3-8dc9-a75ad9b4963d', '27.11.2026', '27.11.2026', 'Gün: 27, Ay: 11, İl: 2026', NULL, false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('f8a9afbb-0ec8-4eca-803a-a4c418a1aa46', '50ae5767-cb36-4ee3-8dc9-a75ad9b4963d', '01.05.1999', '01.05.1999', 'Gün: 01, Ay: 05, İl: 1999', NULL, false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('26e82c72-8eca-4bb3-8e93-9b217ce35c1a', '50ae5767-cb36-4ee3-8dc9-a75ad9b4963d', '31.12.2000', '31.12.2000', 'Gün: 31, Ay: 12, İl: 2000', NULL, true, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercises (id, lesson_id, locale, title, instructions, programming_language, starter_code, hints, execution_mode, time_limit_ms, max_output_chars, status)
VALUES ('1e3e8b60-8407-400e-8067-e7b2c73c8d71', '00b379dd-9c3a-4f8b-81e4-ab6bc77b18f7', 'az', 'Ədəd 1-dən 100-ə qədərdirmi?', 'Tam ədəd oxuyun (`int(input())`). Ədəd 1 ilə 100 arasındadırsa (hər ikisi daxil) `True`, əks halda `False` çap edin. Yalnız bool dəyərini çap edin.', 'python', 'n = int(input())

# 1 <= n <= 100 nəticəsini çap edin
', '["Müqayisənin nəticəsi artıq `True` və ya `False`-dur, `if` yazmaq vacib deyil.","`1 <= n <= 100` və ya `n >= 1 and n <= 100`."]'::jsonb, 'pyodide_worker', 4000, 10000, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_solutions (exercise_id, solution_code) VALUES ('1e3e8b60-8407-400e-8067-e7b2c73c8d71', 'n = int(input())
print(1 <= n <= 100)') ON CONFLICT (exercise_id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('d15a349d-ad75-4a6c-8051-429a1495655f', '1e3e8b60-8407-400e-8067-e7b2c73c8d71', '50 → True', '50', 'True', NULL, false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('2d8e3de1-eb54-45c4-8d65-88fc6ee73033', '1e3e8b60-8407-400e-8067-e7b2c73c8d71', '0 → False', '0', 'False', NULL, false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('8decef4e-afeb-4c55-83a1-94406ad5e07b', '1e3e8b60-8407-400e-8067-e7b2c73c8d71', '100 → True (sərhəd)', '100', 'True', NULL, false, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('8e94a86f-a823-4d16-824f-ab20ce7d30fc', '1e3e8b60-8407-400e-8067-e7b2c73c8d71', '101 → False', '101', 'False', NULL, true, 4)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercises (id, lesson_id, locale, title, instructions, programming_language, starter_code, hints, execution_mode, time_limit_ms, max_output_chars, status)
VALUES ('dd6ce3bc-f55a-403f-80d9-fa1fe44625a4', '00b379dd-9c3a-4f8b-81e4-ab6bc77b18f7', 'az', 'Uzun il, yoxsa adi il?', 'İl daxil edin. Qayda: il 4-ə bölünür VƏ (100-ə bölünmür VƏ YA 400-ə bölünür) isə `Uzun il`, əks halda `Adi il` çap edin. Məsələn 2024 → Uzun il, 1900 → Adi il, 2000 → Uzun il.', 'python', 'il = int(input())

# Qaydanı and/or və mötərizə ilə yazın
', '["`il % 4 == 0` 4-ə bölünməni yoxlayır.","İkinci hissəni mötərizəyə alın: `(il % 100 != 0 or il % 400 == 0)`."]'::jsonb, 'pyodide_worker', 4000, 10000, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_solutions (exercise_id, solution_code) VALUES ('dd6ce3bc-f55a-403f-80d9-fa1fe44625a4', 'il = int(input())
if il % 4 == 0 and (il % 100 != 0 or il % 400 == 0):
    print("Uzun il")
else:
    print("Adi il")') ON CONFLICT (exercise_id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('5303051c-7e4d-4719-8ab0-dbaa2ee195b6', 'dd6ce3bc-f55a-403f-80d9-fa1fe44625a4', '2024 → Uzun il', '2024', 'Uzun il', NULL, false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('76a0182f-1489-4b65-8887-9ee9ca0bb74e', 'dd6ce3bc-f55a-403f-80d9-fa1fe44625a4', '1900 → Adi il', '1900', 'Adi il', NULL, false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('ddc8a6ea-5b48-44f0-893c-595ea5d8beae', 'dd6ce3bc-f55a-403f-80d9-fa1fe44625a4', '2000 → Uzun il', '2000', 'Uzun il', NULL, false, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('b81f978e-299b-4acb-857d-5c8ff5c43f34', 'dd6ce3bc-f55a-403f-80d9-fa1fe44625a4', '2023 → Adi il', '2023', 'Adi il', NULL, true, 4)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercises (id, lesson_id, locale, title, instructions, programming_language, starter_code, hints, execution_mode, time_limit_ms, max_output_chars, status)
VALUES ('4702bd51-a6ee-40aa-86c4-c75dabc86733', '00b379dd-9c3a-4f8b-81e4-ab6bc77b18f7', 'az', 'Üçbucaq mümkündürmü?', 'Üç tərəf uzunluğu daxil edilir (hər biri ayrı sətirdə, tam ədəd). Üçbucaq qaydası: istənilən iki tərəfin cəmi üçüncüdən böyük olmalıdır. Mümkündürsə `Üçbucaq mümkündür`, deyilsə `Üçbucaq mümkün deyil` çap edin.', 'python', 'a = int(input())
b = int(input())
c = int(input())

# Üç şərti and ilə birləşdirin
', '["Üç şərt: `a + b > c`, `a + c > b`, `b + c > a`.","Hamısı eyni anda doğru olmalıdır — hansı operator lazımdır?"]'::jsonb, 'pyodide_worker', 4000, 10000, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_solutions (exercise_id, solution_code) VALUES ('4702bd51-a6ee-40aa-86c4-c75dabc86733', 'a = int(input())
b = int(input())
c = int(input())
if a + b > c and a + c > b and b + c > a:
    print("Üçbucaq mümkündür")
else:
    print("Üçbucaq mümkün deyil")') ON CONFLICT (exercise_id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('d393a1a5-7a15-4295-8e63-e7275f4cf0a8', '4702bd51-a6ee-40aa-86c4-c75dabc86733', '3, 4, 5 → mümkündür', '3
4
5', 'Üçbucaq mümkündür', NULL, false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('8a24d05b-82d2-4ac8-825e-d7b91628ab81', '4702bd51-a6ee-40aa-86c4-c75dabc86733', '1, 2, 3 → mümkün deyil', '1
2
3', 'Üçbucaq mümkün deyil', NULL, false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('7cbd6004-35a5-4465-894a-27872ee50eae', '4702bd51-a6ee-40aa-86c4-c75dabc86733', '10, 2, 3 → mümkün deyil', '10
2
3', 'Üçbucaq mümkün deyil', NULL, false, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('39c9397c-52fc-4681-8f6c-3b6e16894260', '4702bd51-a6ee-40aa-86c4-c75dabc86733', '5, 5, 5 → mümkündür', '5
5
5', 'Üçbucaq mümkündür', NULL, true, 4)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercises (id, lesson_id, locale, title, instructions, programming_language, starter_code, hints, execution_mode, time_limit_ms, max_output_chars, status)
VALUES ('7cb36652-7aae-40f0-81c1-dfd8394c2004', 'f0deb767-b5f8-4df6-8c2e-89a0cb9ca019', 'az', 'Müsbət, mənfi, yoxsa sıfır?', 'Tam ədəd oxuyun. Ədəd 0-dan böyükdürsə `Müsbət`, 0-dan kiçikdirsə `Mənfi`, əks halda `Sıfır` çap edin.', 'python', 'n = int(input())

# if / elif / else ilə yazın
', '["`if n > 0` ilə başlayın.","Sıfır üçün ayrıca şərt yazmayın, `else` kifayətdir."]'::jsonb, 'pyodide_worker', 4000, 10000, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_solutions (exercise_id, solution_code) VALUES ('7cb36652-7aae-40f0-81c1-dfd8394c2004', 'n = int(input())
if n > 0:
    print("Müsbət")
elif n < 0:
    print("Mənfi")
else:
    print("Sıfır")') ON CONFLICT (exercise_id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('30d2e52e-e70a-4766-8fbc-4766ae71aa06', '7cb36652-7aae-40f0-81c1-dfd8394c2004', '5 → Müsbət', '5', 'Müsbət', NULL, false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('af349398-3ecc-46a9-878b-e71f6f608994', '7cb36652-7aae-40f0-81c1-dfd8394c2004', '-3 → Mənfi', '-3', 'Mənfi', NULL, false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('74ad6036-9926-4c5e-8496-5f741d2d5485', '7cb36652-7aae-40f0-81c1-dfd8394c2004', '0 → Sıfır', '0', 'Sıfır', NULL, false, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercises (id, lesson_id, locale, title, instructions, programming_language, starter_code, hints, execution_mode, time_limit_ms, max_output_chars, status)
VALUES ('0a4254ba-6cf7-4180-812f-4b2e5fb8a9cf', 'f0deb767-b5f8-4df6-8c2e-89a0cb9ca019', 'az', 'Kino bileti: yaş və tələbə kartı', 'Əvvəl yaş (tam ədəd), sonra tələbə kartı barədə cavab (`beli` və ya `xeyr`) oxuyun (hər biri ayrı sətirdə). Qayda: yaş 12-dən kiçikdirsə bilet 5 AZN; əks halda tələbə kartı varsa 7 AZN, yoxdursa 10 AZN. `Qiymət: <məbləğ> AZN` çap edin.', 'python', 'yas = int(input())
kart = input()

# Daxili şərt istifadə edin
', '["Əvvəl `yas < 12` yoxlayın. Qalan halda ikinci sualı daxili `if` ilə verin.","Hər halda `qiymet` dəyişəninə dəyər yazın, sonda bir `print` ilə çıxarın."]'::jsonb, 'pyodide_worker', 4000, 10000, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_solutions (exercise_id, solution_code) VALUES ('0a4254ba-6cf7-4180-812f-4b2e5fb8a9cf', 'yas = int(input())
kart = input()
if yas < 12:
    qiymet = 5
else:
    if kart == "beli":
        qiymet = 7
    else:
        qiymet = 10
print("Qiymət:", qiymet, "AZN")') ON CONFLICT (exercise_id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('a77ea521-5492-4977-8535-393491c0d68d', '0a4254ba-6cf7-4180-812f-4b2e5fb8a9cf', '8 yaş → 5 AZN', '8
xeyr', 'Qiymət: 5 AZN', NULL, false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('104d4d51-5348-4511-8167-3f2e7c1afd2a', '0a4254ba-6cf7-4180-812f-4b2e5fb8a9cf', '20 yaş, kart var → 7 AZN', '20
beli', 'Qiymət: 7 AZN', NULL, false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('a08521a9-a126-49c0-8338-aa9cd4c2e34c', '0a4254ba-6cf7-4180-812f-4b2e5fb8a9cf', '30 yaş, kart yox → 10 AZN', '30
xeyr', 'Qiymət: 10 AZN', NULL, false, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('485ffe1b-3931-435e-8dbe-47680a895c64', '0a4254ba-6cf7-4180-812f-4b2e5fb8a9cf', '8 yaş, kart var → 5 AZN (kart əhəmiyyətsiz)', '8
beli', 'Qiymət: 5 AZN', NULL, true, 4)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercises (id, lesson_id, locale, title, instructions, programming_language, starter_code, hints, execution_mode, time_limit_ms, max_output_chars, status)
VALUES ('7120d77a-f47e-4ebc-8537-93ad2e3d8c10', 'f0deb767-b5f8-4df6-8c2e-89a0cb9ca019', 'az', 'Bankomat', 'Düzgün PIN `1234`-dür. Üç sətir oxuyun: daxil edilən PIN (mətn), balans (tam ədəd), çəkiləcək məbləğ (tam ədəd). Qaydalar: PIN səhvdirsə `PIN səhvdir`; məbləğ 0 və ya mənfidirsə `Məbləğ düzgün deyil`; məbləğ balansdan çoxdursa `Balans kifayət etmir`; əks halda `Pul verildi. Qalıq: <qalıq>`.', 'python', 'pin = input()
balans = int(input())
mebleg = int(input())

# Əvvəl PIN-i, sonra məbləği yoxlayın
', '["Şərtlərin sırası vacibdir: əvvəl PIN, sonra məbləğin müsbət olması, sonra balans.","Qalığı `balans - mebleg` ilə hesablayın."]'::jsonb, 'pyodide_worker', 4000, 10000, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_solutions (exercise_id, solution_code) VALUES ('7120d77a-f47e-4ebc-8537-93ad2e3d8c10', 'pin = input()
balans = int(input())
mebleg = int(input())
if pin != "1234":
    print("PIN səhvdir")
elif mebleg <= 0:
    print("Məbləğ düzgün deyil")
elif mebleg > balans:
    print("Balans kifayət etmir")
else:
    print("Pul verildi. Qalıq:", balans - mebleg)') ON CONFLICT (exercise_id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('b3059096-a074-44a8-88f9-942c2e7e12ee', '7120d77a-f47e-4ebc-8537-93ad2e3d8c10', 'Düzgün: PIN 1234, 100, 40 → qalıq 60', '1234
100
40', 'Pul verildi. Qalıq: 60', NULL, false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('25c41784-ea06-485b-8408-3925848cf156', '7120d77a-f47e-4ebc-8537-93ad2e3d8c10', 'PIN səhv', '0000
100
40', 'PIN səhvdir', NULL, false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('4b24670e-2378-407e-8c4f-c08aa0a2e4d0', '7120d77a-f47e-4ebc-8537-93ad2e3d8c10', 'Balans az', '1234
100
150', 'Balans kifayət etmir', NULL, false, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('58dd96c8-bdb7-4ad3-87ca-97f48cf5bc4a', '7120d77a-f47e-4ebc-8537-93ad2e3d8c10', 'Mənfi məbləğ', '1234
100
-5', 'Məbləğ düzgün deyil', NULL, true, 4)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('1cce3cda-73e3-4ad4-8e2e-437d76c741ad', '7120d77a-f47e-4ebc-8537-93ad2e3d8c10', 'Bütün balans', '1234
100
100', 'Pul verildi. Qalıq: 0', NULL, true, 5)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercises (id, lesson_id, locale, title, instructions, programming_language, starter_code, hints, execution_mode, time_limit_ms, max_output_chars, status)
VALUES ('e213c3b1-9d10-4b35-8d82-62246619f091', '56b32236-f321-4088-863f-6a741e0ef6e9', 'az', 'Layihə: Qeydiyyat yoxlayıcısı', 'Üç sətir oxuyun (`input()`, sual mətni olmadan): istifadəçi adı, parol, parolun təkrarı. İstifadəçi adını `strip()` ilə təmizləyin. Qaydaları BU SIRA ilə yoxlayın və yalnız ilk pozulan qaydanın mesajını çap edin: (1) ad boşdur → `Xəta: ad boş ola bilməz`; (2) parol 8 simvoldan qısadır → `Xəta: parol ən azı 8 simvol olmalıdır`; (3) ad (böyük/kiçik hərfə baxmadan) parolun içindədir → `Xəta: parol istifadəçi adını ehtiva etməməlidir`; (4) parol təkrardan fərqlidir → `Xəta: parollar uyğun gəlmir`; (5) hər şey düzgündür → `Qeydiyyat uğurludur: <təmizlənmiş ad>`.', 'python', 'ad = input().strip()
parol = input()
tekrar = input()

# Qaydaları elif zənciri ilə yazın
', '["Hər qaydanı ayrıca şərt kimi yazın, sonra `if ... elif ... elif ... else` ilə birləşdirin.","Şərtlər: `len(ad) == 0`, `len(parol) < 8`, `ad.lower() in parol.lower()`, `parol != tekrar`.","Boş ad yoxlaması ən əvvəldə olmalıdır. Niyə? `\"\" in \"abc\"` nə verir?"]'::jsonb, 'pyodide_worker', 4000, 10000, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_solutions (exercise_id, solution_code) VALUES ('e213c3b1-9d10-4b35-8d82-62246619f091', 'ad = input().strip()
parol = input()
tekrar = input()
if len(ad) == 0:
    print("Xəta: ad boş ola bilməz")
elif len(parol) < 8:
    print("Xəta: parol ən azı 8 simvol olmalıdır")
elif ad.lower() in parol.lower():
    print("Xəta: parol istifadəçi adını ehtiva etməməlidir")
elif parol != tekrar:
    print("Xəta: parollar uyğun gəlmir")
else:
    print("Qeydiyyat uğurludur:", ad)') ON CONFLICT (exercise_id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('70c5531f-3a3c-43fb-804a-d79bf8895eba', 'e213c3b1-9d10-4b35-8d82-62246619f091', 'Boş ad', '
abcdefgh
abcdefgh', 'Xəta: ad boş ola bilməz', NULL, false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('ab4b7343-3ed7-41b7-888d-68db04224fc4', 'e213c3b1-9d10-4b35-8d82-62246619f091', 'Qısa parol', 'Aysel
abc123
abc123', 'Xəta: parol ən azı 8 simvol olmalıdır', NULL, false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('0cacfcc8-d2fc-4aa9-8a52-2d4c43644981', 'e213c3b1-9d10-4b35-8d82-62246619f091', 'Parol adı ehtiva edir', 'Aysel
MyAyselPass1
MyAyselPass1', 'Xəta: parol istifadəçi adını ehtiva etməməlidir', NULL, false, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('1427d82e-bac2-41fb-8251-0818d1ccb601', 'e213c3b1-9d10-4b35-8d82-62246619f091', 'Parollar uyğun gəlmir', 'Aysel
Gizli2026X
gizli2026x', 'Xəta: parollar uyğun gəlmir', NULL, false, 4)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('1e7593e3-f88c-44ad-8a14-631685ef62b9', 'e213c3b1-9d10-4b35-8d82-62246619f091', 'Uğurlu (adda boşluqlar silinir)', '  Aysel 
Gizli2026X
Gizli2026X', 'Qeydiyyat uğurludur: Aysel', NULL, false, 5)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('bd64d13f-eea1-4891-8186-da2c2fda7ba9', 'e213c3b1-9d10-4b35-8d82-62246619f091', 'Sərhəd: tam 8 simvol', 'Ali
12345678
12345678', 'Qeydiyyat uğurludur: Ali', NULL, true, 6)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('3c4fa115-5911-429e-8d75-3f711ea7fdbf', 'e213c3b1-9d10-4b35-8d82-62246619f091', 'Sərhəd: 7 simvol', 'Ali
1234567
1234567', 'Xəta: parol ən azı 8 simvol olmalıdır', NULL, true, 7)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercises (id, lesson_id, locale, title, instructions, programming_language, starter_code, hints, execution_mode, time_limit_ms, max_output_chars, status)
VALUES ('52000bc8-56d3-4707-873a-386ea39ebe9f', '30000000-0000-4000-8000-000000000009', 'az', '1-dən N-ə qədər çap et', 'İstifadəçi bir N ədədi daxil edir. for dövrü ilə 1-dən N-ə qədər (N daxil olmaqla) ədədləri hər biri ayrı sətirdə çap et.

Məsələn N = 3 olsa:
1
2
3', 'python', 'n = int(input())
# for dövrünü bura yaz', '["range(1, ?) yaz. Sonuncu ədəd daxil olmur.","Stop dəyəri n + 1 olmalıdır."]'::jsonb, 'pyodide_worker', 4000, 10000, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_solutions (exercise_id, solution_code) VALUES ('52000bc8-56d3-4707-873a-386ea39ebe9f', 'n = int(input())
for i in range(1, n + 1):
    print(i)') ON CONFLICT (exercise_id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('56b1b067-f12a-4ed2-8fb5-f635629c631a', '52000bc8-56d3-4707-873a-386ea39ebe9f', 'N = 3', '3', '1
2
3', NULL, false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('30bd9eaa-10f2-469c-8fa0-2efe1774008f', '52000bc8-56d3-4707-873a-386ea39ebe9f', 'N = 1', '1', '1', NULL, false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('09c3022f-ef7f-47df-8978-336f0ab399b6', '52000bc8-56d3-4707-873a-386ea39ebe9f', 'N = 5', '5', '1
2
3
4
5', NULL, false, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercises (id, lesson_id, locale, title, instructions, programming_language, starter_code, hints, execution_mode, time_limit_ms, max_output_chars, status)
VALUES ('4048cc8e-5646-43a2-82d2-c7395f442f3d', '30000000-0000-4000-8000-000000000009', 'az', 'Geriyə sayım', 'İstifadəçi N ədədini daxil edir. N-dən 1-ə qədər geriyə say (hər biri ayrı sətirdə), sonda isə `Başladı!` çap et.

Məsələn N = 3 olsa:
3
2
1
Başladı!', 'python', 'n = int(input())
# geriyə sayan dövrü bura yaz
print("Başladı!")', '["Mənfi addım işlət: range(start, stop, -1).","Stop 0 olarsa 0 daxil olmur, sonuncu ədəd 1 olur."]'::jsonb, 'pyodide_worker', 4000, 10000, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_solutions (exercise_id, solution_code) VALUES ('4048cc8e-5646-43a2-82d2-c7395f442f3d', 'n = int(input())
for i in range(n, 0, -1):
    print(i)
print("Başladı!")') ON CONFLICT (exercise_id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('7265900d-5bce-464d-8e68-ffcc352db9f9', '4048cc8e-5646-43a2-82d2-c7395f442f3d', 'N = 3', '3', '3
2
1
Başladı!', NULL, false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('be9e9a6a-b949-4f11-8f5a-6c2aa74e11bf', '4048cc8e-5646-43a2-82d2-c7395f442f3d', 'N = 1', '1', '1
Başladı!', NULL, false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercises (id, lesson_id, locale, title, instructions, programming_language, starter_code, hints, execution_mode, time_limit_ms, max_output_chars, status)
VALUES ('04a520f2-e753-46fc-80ed-b90c247709ae', '30000000-0000-4000-8000-000000000009', 'az', '1-dən N-ə qədər cüt ədədlərin cəmi', 'İstifadəçi N ədədi daxil edir. 1-dən N-ə qədər olan cüt ədədlərin cəmini tap və yalnız həmin cəmi çap et.

Məsələn N = 6 olsa, cüt ədədlər 2, 4, 6-dır və cavab 12 olmalıdır.', 'python', 'n = int(input())
cem = 0
# dövrü bura yaz
print(cem)', '["Hər ədədi yoxlamaq əvəzinə step = 2 ilə birbaşa cüt ədədlərdən başla.","Başlanğıc 2, stop n + 1, addım 2."]'::jsonb, 'pyodide_worker', 4000, 10000, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_solutions (exercise_id, solution_code) VALUES ('04a520f2-e753-46fc-80ed-b90c247709ae', 'n = int(input())
cem = 0
for i in range(2, n + 1, 2):
    cem = cem + i
print(cem)') ON CONFLICT (exercise_id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('1ad8fed4-d14c-455f-843e-55186d7b7845', '04a520f2-e753-46fc-80ed-b90c247709ae', 'N = 6', '6', '12', NULL, false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('2f8eb13c-655b-41f3-8eb4-2e11fb0b2382', '04a520f2-e753-46fc-80ed-b90c247709ae', 'N = 1 (cüt ədəd yoxdur)', '1', '0', NULL, false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('2acc6d75-dbef-481d-8671-4f6452a17156', '04a520f2-e753-46fc-80ed-b90c247709ae', 'N = 9', '9', '20', NULL, false, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercises (id, lesson_id, locale, title, instructions, programming_language, starter_code, hints, execution_mode, time_limit_ms, max_output_chars, status)
VALUES ('75416472-99bd-4906-8bbc-64023d0cb6fd', '30000000-0000-4000-8000-000000000009', 'az', 'Sait hərfləri say', 'İstifadəçi kiçik hərflərlə bir söz daxil edir. Sözdəki sait hərflərin (a, e, ə, ı, i, o, ö, u, ü) sayını for dövrü ilə tap və yalnız sayı çap et.

İpucu: bir hərfin saitlər sırasında olub-olmadığını `harf in "aeəıioöuü"` ilə yoxlaya bilərsən.', 'python', 'soz = input()
say = 0
# dövrü bura yaz
print(say)', '["for harf in soz: yaz — hər hərf növbə ilə harf dəyişəninə düşəcək.","Şərt doğru olanda say = say + 1 et."]'::jsonb, 'pyodide_worker', 4000, 10000, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_solutions (exercise_id, solution_code) VALUES ('75416472-99bd-4906-8bbc-64023d0cb6fd', 'soz = input()
say = 0
for harf in soz:
    if harf in "aeəıioöuü":
        say = say + 1
print(say)') ON CONFLICT (exercise_id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('e7719f35-7295-4395-82a4-6015fb8a7cf1', '75416472-99bd-4906-8bbc-64023d0cb6fd', 'kitab', 'kitab', '2', NULL, false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('2db52fe1-d14d-49bc-8689-0be7b2350f12', '75416472-99bd-4906-8bbc-64023d0cb6fd', 'sait yoxdur', 'mmm', '0', NULL, false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('395a0b72-4c3c-4a7a-86f7-03a7b83a9945', '75416472-99bd-4906-8bbc-64023d0cb6fd', 'azərbaycan', 'azərbaycan', '4', NULL, false, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercises (id, lesson_id, locale, title, instructions, programming_language, starter_code, hints, execution_mode, time_limit_ms, max_output_chars, status)
VALUES ('a6554e67-18cf-410d-89f1-57a8a4450ea3', '48693cb3-121b-441e-84f6-bb120070f3fd', 'az', 'while ilə geriyə sayım', 'İstifadəçi N ədədini daxil edir (N ≥ 1). while dövrü ilə N-dən 1-ə qədər geriyə say (hər biri ayrı sətirdə), sonda `Start` çap et.', 'python', 'n = int(input())
# while dövrünü bura yaz
print("Start")', '["Şərt: n >= 1.","Hər təkrarda n = n - 1 yaz ki, dövr bitsin."]'::jsonb, 'pyodide_worker', 4000, 10000, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_solutions (exercise_id, solution_code) VALUES ('a6554e67-18cf-410d-89f1-57a8a4450ea3', 'n = int(input())
while n >= 1:
    print(n)
    n = n - 1
print("Start")') ON CONFLICT (exercise_id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('569e75da-0744-4ddc-89dc-6389a2bd145e', 'a6554e67-18cf-410d-89f1-57a8a4450ea3', 'N = 3', '3', '3
2
1
Start', NULL, false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('8e19b412-a9bf-4e8d-82ba-1e23095b448b', 'a6554e67-18cf-410d-89f1-57a8a4450ea3', 'N = 1', '1', '1
Start', NULL, false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercises (id, lesson_id, locale, title, instructions, programming_language, starter_code, hints, execution_mode, time_limit_ms, max_output_chars, status)
VALUES ('59414e31-0933-4ee6-885c-804d1ec8f6a1', '48693cb3-121b-441e-84f6-bb120070f3fd', 'az', '0 yazılana qədər ədədləri topla', 'İstifadəçi ədədlər daxil edir. 0 daxil edəndə proqram dayanır. Daxil edilmiş ədədlərin cəmini çap et (0 cəmə təsir etmir). `input()` içinə mətn yazma.', 'python', 'cem = 0
eded = int(input())
# dövrü bura yaz
print(cem)', '["İlk ədədi dövrdən əvvəl oxu.","Dövrün sonunda yeni ədədi oxumağı unutma, əks halda dövr bitməz."]'::jsonb, 'pyodide_worker', 4000, 10000, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_solutions (exercise_id, solution_code) VALUES ('59414e31-0933-4ee6-885c-804d1ec8f6a1', 'cem = 0
eded = int(input())
while eded != 0:
    cem = cem + eded
    eded = int(input())
print(cem)') ON CONFLICT (exercise_id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('965450bb-1d1f-4244-88a3-674f6d01b906', '59414e31-0933-4ee6-885c-804d1ec8f6a1', 'Adi hal', '5
3
2
0', '10', NULL, false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('33bb7072-9b39-4d81-858a-15d11f965cd6', '59414e31-0933-4ee6-885c-804d1ec8f6a1', 'Dərhal 0', '0', '0', NULL, false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('1f796ed2-837a-451b-82ba-19fcb309736c', '59414e31-0933-4ee6-885c-804d1ec8f6a1', 'Mənfi ədədlərlə', '-4
4
7
0', '7', NULL, false, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercises (id, lesson_id, locale, title, instructions, programming_language, starter_code, hints, execution_mode, time_limit_ms, max_output_chars, status)
VALUES ('12164621-00e1-4e0b-8d06-dacf20f1a2a2', '48693cb3-121b-441e-84f6-bb120070f3fd', 'az', 'Ədədin rəqəmlərini say', 'İstifadəçi müsbət tam ədəd daxil edir. Ədədin neçə rəqəmdən ibarət olduğunu while dövrü ilə tap və çap et (len() və ya str() istifadə etmə).

İpucu: bir ədədi `// 10` ilə bölsən, son rəqəm silinir (123 // 10 = 12).', 'python', 'n = int(input())
say = 0
# dövrü bura yaz
print(say)', '["n // 10 ədədin son rəqəmini atır.","Ədəd 0 olana qədər davam et: while n > 0."]'::jsonb, 'pyodide_worker', 4000, 10000, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_solutions (exercise_id, solution_code) VALUES ('12164621-00e1-4e0b-8d06-dacf20f1a2a2', 'n = int(input())
say = 0
while n > 0:
    n = n // 10
    say = say + 1
print(say)') ON CONFLICT (exercise_id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('10ab9497-a59b-454b-824e-6b3296b8290b', '12164621-00e1-4e0b-8d06-dacf20f1a2a2', '12345', '12345', '5', NULL, false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('a50718bc-70a6-4182-8918-11b98216d7ab', '12164621-00e1-4e0b-8d06-dacf20f1a2a2', 'Bir rəqəm', '7', '1', NULL, false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('e9a7aefa-b1c4-470d-8ac6-6aef5826c2b6', '12164621-00e1-4e0b-8d06-dacf20f1a2a2', '1000', '1000', '4', NULL, false, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercises (id, lesson_id, locale, title, instructions, programming_language, starter_code, hints, execution_mode, time_limit_ms, max_output_chars, status)
VALUES ('6d728c51-9e54-4303-8c08-86113b605041', '48693cb3-121b-441e-84f6-bb120070f3fd', 'az', 'Ən böyük ədədi tap', 'İstifadəçi müsbət ədədlər daxil edir və sonda 0 yazır. Daxil edilən ədədlər arasında ən böyüyünü çap et. Ən azı bir müsbət ədəd daxil ediləcək. Əgər ilk ədəd dərhal 0-dırsa, 0 çap et.', 'python', 'eded = int(input())
en_boyuk = eded
# dövrü bura yaz
print(en_boyuk)', '["Başlanğıc en_boyuk dəyəri ilk ədəd olsun.","if eded > en_boyuk: ilə yenilə, sonra növbəti ədədi oxu."]'::jsonb, 'pyodide_worker', 4000, 10000, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_solutions (exercise_id, solution_code) VALUES ('6d728c51-9e54-4303-8c08-86113b605041', 'eded = int(input())
en_boyuk = eded
while eded != 0:
    if eded > en_boyuk:
        en_boyuk = eded
    eded = int(input())
print(en_boyuk)') ON CONFLICT (exercise_id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('dfb10760-bcf6-41ea-8134-9e56ee6eaeb5', '6d728c51-9e54-4303-8c08-86113b605041', 'Adi hal', '3
9
4
0', '9', NULL, false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('d8839a80-32cc-4c83-8fd8-6cc371f9ace8', '6d728c51-9e54-4303-8c08-86113b605041', 'Bir ədəd', '5
0', '5', NULL, false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('69e1a6ac-2bb7-4024-8e74-fc1d061b40e1', '6d728c51-9e54-4303-8c08-86113b605041', 'Eyni ədədlər', '7
7
0', '7', NULL, false, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('ff6c0ddd-3a14-4efe-86c0-022cec252428', '6d728c51-9e54-4303-8c08-86113b605041', 'Dərhal 0', '0', '0', NULL, false, 4)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercises (id, lesson_id, locale, title, instructions, programming_language, starter_code, hints, execution_mode, time_limit_ms, max_output_chars, status)
VALUES ('75c1a21c-c16b-4342-8be8-395e2440ec17', 'cf17e462-4c6c-4830-89ed-e6cde6b46ce5', 'az', '3-ə bölünənləri ötür', 'İstifadəçi N ədədi daxil edir (N ≥ 1). 1-dən N-ə qədər (N daxil) ədədləri çap et, amma 3-ə tam bölünən ədədləri `continue` ilə ötür.', 'python', 'n = int(input())
# for və continue ilə yaz
', '["`range(1, n + 1)` ilə 1-dən N-ə qədər gəz.","`if i % 3 == 0:` daxilində `continue` yaz, `print(i)` isə `if`-dən sonra olsun."]'::jsonb, 'pyodide_worker', 4000, 10000, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_solutions (exercise_id, solution_code) VALUES ('75c1a21c-c16b-4342-8be8-395e2440ec17', 'n = int(input())
for i in range(1, n + 1):
    if i % 3 == 0:
        continue
    print(i)') ON CONFLICT (exercise_id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('216577db-1a0f-49ba-84eb-d2d6e07e45ac', '75c1a21c-c16b-4342-8be8-395e2440ec17', 'N = 5', '5', '1
2
4
5', NULL, false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('3601370e-1b02-4c8c-8f97-ea46c527a57e', '75c1a21c-c16b-4342-8be8-395e2440ec17', 'N = 7', '7', '1
2
4
5
7', NULL, false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('b90d0266-58c2-4e84-87db-11778decb241', '75c1a21c-c16b-4342-8be8-395e2440ec17', 'N = 2', '2', '1
2', NULL, true, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercises (id, lesson_id, locale, title, instructions, programming_language, starter_code, hints, execution_mode, time_limit_ms, max_output_chars, status)
VALUES ('a2f3e4a6-47de-4708-8b83-1dcbbe8572e8', 'cf17e462-4c6c-4830-89ed-e6cde6b46ce5', 'az', 'İlk mənfi ədəddə dayan', 'İstifadəçi alt-alta tam ədədlər daxil edir. İlk mənfi ədəd (`< 0`) gələn kimi dövrü `break` ilə dayandır (mənfi ədəd cəmə daxil edilmir). O vaxta qədər oxunan ədədlərin cəmini çap et.', 'python', 'cem = 0
while True:
    # ədədi oxu, mənfidirsə break et, deyilsə cəmə əlavə et
', '["Yoxlamanı `cem = cem + x` sətrindən ƏVVƏL yaz.","`if x < 0:` olduqda `break` et."]'::jsonb, 'pyodide_worker', 4000, 10000, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_solutions (exercise_id, solution_code) VALUES ('a2f3e4a6-47de-4708-8b83-1dcbbe8572e8', 'cem = 0
while True:
    x = int(input())
    if x < 0:
        break
    cem = cem + x
print(cem)') ON CONFLICT (exercise_id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('0eeb5805-496d-4ca3-8ea3-da6192a0662c', 'a2f3e4a6-47de-4708-8b83-1dcbbe8572e8', '4, 6, -1 → 10', '4
6
-1', '10', NULL, false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('5dacc15d-2dbd-4f7c-88b3-69670bba5cbe', 'a2f3e4a6-47de-4708-8b83-1dcbbe8572e8', 'Dərhal mənfi: -5 → 0', '-5', '0', NULL, false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('c10d77b4-2efb-437c-8720-3e252c57305d', 'a2f3e4a6-47de-4708-8b83-1dcbbe8572e8', '0 dayandırmır: 5, 0, 3, -2 → 8', '5
0
3
-2', '8', NULL, true, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercises (id, lesson_id, locale, title, instructions, programming_language, starter_code, hints, execution_mode, time_limit_ms, max_output_chars, status)
VALUES ('1d11d8f7-98c5-4952-816f-3c30e1e70ab1', 'cf17e462-4c6c-4830-89ed-e6cde6b46ce5', 'az', 'Sadə, yoxsa mürəkkəb ədəd?', 'İstifadəçi N tam ədədi daxil edir (N ≥ 2). Əgər N sadə ədəddirsə (1-dən və özündən başqa böləni yoxdursa) `Sadə`, əks halda `Mürəkkəb` çap et. Bölən tapılan kimi `break` ilə dövrü dayandır.', 'python', 'n = int(input())
sade = True
# 2-dən n-1-ə qədər bölən axtar
', '["`sade = True` dəyişəni saxla. `range(2, n)` içində `n % i == 0` olarsa `sade = False` və `break` yaz.","Dövrdən sonra `if sade:` ilə nəticəni çap et."]'::jsonb, 'pyodide_worker', 4000, 10000, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_solutions (exercise_id, solution_code) VALUES ('1d11d8f7-98c5-4952-816f-3c30e1e70ab1', 'n = int(input())
sade = True
for i in range(2, n):
    if n % i == 0:
        sade = False
        break
if sade:
    print("Sadə")
else:
    print("Mürəkkəb")') ON CONFLICT (exercise_id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('6b1e9f3f-4065-4bb4-8a9f-d764229e5426', '1d11d8f7-98c5-4952-816f-3c30e1e70ab1', '7 → Sadə', '7', 'Sadə', NULL, false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('a84351ca-3dc8-4962-86a1-cdb4112452a8', '1d11d8f7-98c5-4952-816f-3c30e1e70ab1', '12 → Mürəkkəb', '12', 'Mürəkkəb', NULL, false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('27b9beab-d878-4c23-83f6-064b07b1da82', '1d11d8f7-98c5-4952-816f-3c30e1e70ab1', '2 → Sadə (sərhəd)', '2', 'Sadə', NULL, false, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('632a4d6b-8aa9-4e0f-8a2b-9a7d08e956e9', '1d11d8f7-98c5-4952-816f-3c30e1e70ab1', '9 → Mürəkkəb', '9', 'Mürəkkəb', NULL, true, 4)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercises (id, lesson_id, locale, title, instructions, programming_language, starter_code, hints, execution_mode, time_limit_ms, max_output_chars, status)
VALUES ('0826d1cf-b3a8-4a68-8fb7-ffeb04c3f188', 'e8b69278-0ea1-4876-8579-992a160c2331', 'az', 'Ulduz kvadratı', 'İstifadəçi N tam ədədi daxil edir (N ≥ 1). İç-içə dövr ilə N sətir və hər sətirdə N ədəd `*` olan kvadrat çap et.', 'python', 'n = int(input())
# İç-içə for dövrü ilə N x N ulduz çap et
', '["Daxili dövrdə `print(\"*\", end=\"\")` yaz.","Daxili dövrdən sonra (4 boşluq girinti ilə) boş `print()` yaz."]'::jsonb, 'pyodide_worker', 4000, 10000, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_solutions (exercise_id, solution_code) VALUES ('0826d1cf-b3a8-4a68-8fb7-ffeb04c3f188', 'n = int(input())
for s in range(n):
    for k in range(n):
        print("*", end="")
    print()') ON CONFLICT (exercise_id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('cd9bc957-b2f8-4504-8a4c-ab87c257b355', '0826d1cf-b3a8-4a68-8fb7-ffeb04c3f188', 'N = 3', '3', '***
***
***', NULL, false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('34f56c55-2c36-4be7-8bde-7ecdcbda138e', '0826d1cf-b3a8-4a68-8fb7-ffeb04c3f188', 'N = 1', '1', '*', NULL, false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('94a479dd-daa6-4692-85a3-b680d0339115', '0826d1cf-b3a8-4a68-8fb7-ffeb04c3f188', 'N = 4', '4', '****
****
****
****', NULL, true, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercises (id, lesson_id, locale, title, instructions, programming_language, starter_code, hints, execution_mode, time_limit_ms, max_output_chars, status)
VALUES ('c1017151-d12e-4956-84ee-a9baa4a834be', 'e8b69278-0ea1-4876-8579-992a160c2331', 'az', 'Ədəd pilləkəni', 'İstifadəçi N ədədi daxil edir (N ≥ 1). 1-ci sətirdə `1`, 2-ci sətirdə `12`, 3-cü sətirdə `123`, ..., N-ci sətirdə `12...N` çap et (boşluqsuz).', 'python', 'n = int(input())
# Xarici dövr 1..n, daxili dövr 1..s
', '["Xarici dövr: `for s in range(1, n + 1):`.","Daxili dövr: `for k in range(1, s + 1):` və içində `print(k, end=\"\")`."]'::jsonb, 'pyodide_worker', 4000, 10000, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_solutions (exercise_id, solution_code) VALUES ('c1017151-d12e-4956-84ee-a9baa4a834be', 'n = int(input())
for s in range(1, n + 1):
    for k in range(1, s + 1):
        print(k, end="")
    print()') ON CONFLICT (exercise_id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('a88a00ce-4111-44c1-8061-4fe723b5e83f', 'c1017151-d12e-4956-84ee-a9baa4a834be', 'N = 3', '3', '1
12
123', NULL, false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('2b3bfebe-1afc-44b0-856c-64e08c60092c', 'c1017151-d12e-4956-84ee-a9baa4a834be', 'N = 4', '4', '1
12
123
1234', NULL, false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('e651a8e4-6247-4865-8b9a-33d221296caa', 'c1017151-d12e-4956-84ee-a9baa4a834be', 'N = 1', '1', '1', NULL, true, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercises (id, lesson_id, locale, title, instructions, programming_language, starter_code, hints, execution_mode, time_limit_ms, max_output_chars, status)
VALUES ('c53ba1f1-0a79-4b1f-8a32-a5916903cd80', 'e8b69278-0ea1-4876-8579-992a160c2331', 'az', 'Cəmi hədəfə bərabər olan cütlüklər', 'İki tam ədəd oxunur: `n` və `hedef`. 1-dən `n`-ə qədər (n daxil) bütün `(a, b)` cütlüklərini iç-içə dövrlə yoxla və `a + b == hedef` olan hər cütlüyü `a b` formatında (aralarında boşluqla) ayrı sətirdə çap et.', 'python', 'n = int(input())
hedef = int(input())
# a və b üçün 1..n aralığında iç-içə dövr yaz
', '["Hər iki dövr `range(1, n + 1)` olmalıdır.","Daxili dövrün içində `if a + b == hedef:` olduqda `print(a, b)` yaz."]'::jsonb, 'pyodide_worker', 4000, 10000, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_solutions (exercise_id, solution_code) VALUES ('c53ba1f1-0a79-4b1f-8a32-a5916903cd80', 'n = int(input())
hedef = int(input())
for a in range(1, n + 1):
    for b in range(1, n + 1):
        if a + b == hedef:
            print(a, b)') ON CONFLICT (exercise_id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('250dfef9-3fe1-47f9-8587-87a9857dee05', 'c53ba1f1-0a79-4b1f-8a32-a5916903cd80', 'n=3, hedef=4 → (1,3),(2,2),(3,1)', '3
4', '1 3
2 2
3 1', NULL, false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('b7e18b52-192d-44c5-87b5-bfa59c687b78', 'c53ba1f1-0a79-4b1f-8a32-a5916903cd80', 'n=2, hedef=4 → (2,2)', '2
4', '2 2', NULL, false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('a4c44653-2cdb-498b-8aed-0e746a5994ef', 'c53ba1f1-0a79-4b1f-8a32-a5916903cd80', 'n=4, hedef=3 → (1,2),(2,1)', '4
3', '1 2
2 1', NULL, true, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercises (id, lesson_id, locale, title, instructions, programming_language, starter_code, hints, execution_mode, time_limit_ms, max_output_chars, status)
VALUES ('1ad7854d-03f8-48ae-84f7-802e58c9194f', '8e76da91-e4d2-45ae-8563-79d7eb3c695a', 'az', 'Layihə: Gizli ədədi tap (gizli = 42)', 'Gizli ədəd `42`-dir. İstifadəçi tapana qədər hər sətirdə bir tam ədəd oxu (`input()` içində sual mətni yazma). Hər təxmində cəhd sayını 1 artır:
- təxmin < 42 olarsa `Çox kiçik` çap et;
- təxmin > 42 olarsa `Çox böyük` çap et;
- təxmin == 42 olarsa `Tapdın! Cəhd sayı: <say>` çap et və dövrü dayandır.', 'python', 'gizli = 42
cehd = 0

# while dövrünü və if / elif / else yoxlamasını yaz
', '["`cehd = 0` dövrdən əvvəl, `cehd = cehd + 1` isə `texmin = int(input())`-dan dərhal sonra olmalıdır.","Düzgün tapıldıqda `print(f\"Tapdın! Cəhd sayı: {cehd}\")` və `break` yaz."]'::jsonb, 'pyodide_worker', 4000, 10000, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_solutions (exercise_id, solution_code) VALUES ('1ad7854d-03f8-48ae-84f7-802e58c9194f', 'gizli = 42
cehd = 0
while True:
    texmin = int(input())
    cehd = cehd + 1
    if texmin < gizli:
        print("Çox kiçik")
    elif texmin > gizli:
        print("Çox böyük")
    else:
        print(f"Tapdın! Cəhd sayı: {cehd}")
        break') ON CONFLICT (exercise_id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('b11a7b28-823b-4b75-8d20-6bbd16fa5397', '1ad7854d-03f8-48ae-84f7-802e58c9194f', 'İlk cəhddə tapılır (42)', '42', 'Tapdın! Cəhd sayı: 1', NULL, false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('a8d8bde5-d67a-406c-8217-cf54ddee1805', '1ad7854d-03f8-48ae-84f7-802e58c9194f', 'Bir neçə cəhd (20, 50, 42)', '20
50
42', 'Çox kiçik
Çox böyük
Tapdın! Cəhd sayı: 3', NULL, false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('8f73cb9b-da37-48ed-8c26-16571caf19ea', '1ad7854d-03f8-48ae-84f7-802e58c9194f', 'Sərhəd ədədlər (41, 43, 42)', '41
43
42', 'Çox kiçik
Çox böyük
Tapdın! Cəhd sayı: 3', NULL, false, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('d4e1e8f6-8114-47f6-8cb8-a914f7af3018', '1ad7854d-03f8-48ae-84f7-802e58c9194f', '5 cəhddə tapılır', '10
90
30
45
42', 'Çox kiçik
Çox böyük
Çox kiçik
Çox böyük
Tapdın! Cəhd sayı: 5', NULL, true, 4)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercises (id, lesson_id, locale, title, instructions, programming_language, starter_code, hints, execution_mode, time_limit_ms, max_output_chars, status)
VALUES ('90def516-3471-44a9-8b0b-98b82e5ebb58', 'bfcd68b3-39e2-48ab-8ea3-5301ca11b458', 'az', 'Birinci və sonuncu elementin cəmi', 'İstifadəçi əvvəl N ədədi (N ≥ 1), sonra N sətirdə tam ədədlər daxil edir. Onları siyahıya yığ, sonra siyahının birinci və sonuncu elementinin cəmini çap et.', 'python', 'n = int(input())
ededler = []
# n ədədi oxuyub siyahıya append et, sonra ededler[0] + ededler[-1] çap et
', '["Dövrün içində `ededler.append(int(input()))` yaz.","Birinci element `ededler[0]`, sonuncu element `ededler[-1]`-dir."]'::jsonb, 'pyodide_worker', 4000, 10000, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_solutions (exercise_id, solution_code) VALUES ('90def516-3471-44a9-8b0b-98b82e5ebb58', 'n = int(input())
ededler = []
for i in range(n):
    ededler.append(int(input()))
print(ededler[0] + ededler[-1])') ON CONFLICT (exercise_id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('be03dc08-e729-473e-825c-f35d79cee851', '90def516-3471-44a9-8b0b-98b82e5ebb58', '3 ədəd: 10, 20, 30 → 40', '3
10
20
30', '40', NULL, false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('bc2fc759-27bf-4e1d-8612-324406f3a909', '90def516-3471-44a9-8b0b-98b82e5ebb58', '1 ədəd: 7 → 14', '1
7', '14', NULL, false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('13c8beda-b864-455c-8e18-3eaf5767f6b9', '90def516-3471-44a9-8b0b-98b82e5ebb58', '4 ədəd: -5, 1, 2, 15 → 10', '4
-5
1
2
15', '10', NULL, true, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercises (id, lesson_id, locale, title, instructions, programming_language, starter_code, hints, execution_mode, time_limit_ms, max_output_chars, status)
VALUES ('22df5c08-a96d-4647-8262-a64581208b2b', 'bfcd68b3-39e2-48ab-8ea3-5301ca11b458', 'az', 'Yalnız müsbət ədədlər siyahısı', 'Əvvəl N, sonra N tam ədəd oxunur. Yalnız müsbət (`> 0`) olanları `musbetler` adlı siyahıya `append()` ilə yığ və sonda `print(musbetler)` ilə siyahının özünü çap et.', 'python', 'n = int(input())
musbetler = []
# Yalnız > 0 olanları əlavə et
', '["Hər ədədi `x = int(input())` ilə oxu.","`if x > 0:` içində `musbetler.append(x)` yaz."]'::jsonb, 'pyodide_worker', 4000, 10000, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_solutions (exercise_id, solution_code) VALUES ('22df5c08-a96d-4647-8262-a64581208b2b', 'n = int(input())
musbetler = []
for i in range(n):
    x = int(input())
    if x > 0:
        musbetler.append(x)
print(musbetler)') ON CONFLICT (exercise_id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('38741422-4f44-4987-81c7-aee5aa70d986', '22df5c08-a96d-4647-8262-a64581208b2b', '4 ədəd: 5, -2, 0, 9 → [5, 9]', '4
5
-2
0
9', '[5, 9]', NULL, false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('75e72ff0-05b2-475e-83dd-66eecca9911c', '22df5c08-a96d-4647-8262-a64581208b2b', 'Hamısı mənfi → []', '2
-1
-5', '[]', NULL, false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('2433d7b9-d14a-463d-8d29-de80c90a70e1', '22df5c08-a96d-4647-8262-a64581208b2b', 'Hamısı müsbət → [1, 2, 3]', '3
1
2
3', '[1, 2, 3]', NULL, true, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercises (id, lesson_id, locale, title, instructions, programming_language, starter_code, hints, execution_mode, time_limit_ms, max_output_chars, status)
VALUES ('39ac24ec-7e54-4535-8a92-06533e71e479', 'bfcd68b3-39e2-48ab-8ea3-5301ca11b458', 'az', 'Ortalamadan böyük olanların sayı', 'Əvvəl N (N ≥ 1), sonra N tam ədəd oxunur. Əvvəlcə bütün ədədləri siyahıya yığ və onların ədədi ortasını (`cem / n`) tap. Sonra siyahını ikinci dəfə gəzərək ortalamadan CİDDİ böyük (`> orta`) olan ədədlərin sayını çap et.', 'python', 'n = int(input())
ededler = []
# 1) Siyahıya yığ və cəmi tap
# 2) Ortalamadan böyük olanları say
', '["1-ci dövrdə ədədləri həm `ededler.append(x)` ilə siyahıya yığ, həm də `cem`-ə topla.","`orta = cem / n` hesabla, sonra `for x in ededler:` ilə `x > orta` olanları say."]'::jsonb, 'pyodide_worker', 4000, 10000, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_solutions (exercise_id, solution_code) VALUES ('39ac24ec-7e54-4535-8a92-06533e71e479', 'n = int(input())
ededler = []
cem = 0
for i in range(n):
    x = int(input())
    ededler.append(x)
    cem = cem + x
orta = cem / n
say = 0
for x in ededler:
    if x > orta:
        say = say + 1
print(say)') ON CONFLICT (exercise_id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('9b643693-c3d4-4939-8980-fbe7add048bc', '39ac24ec-7e54-4535-8a92-06533e71e479', '10, 20, 30 (orta 20) → 1 (yalnız 30)', '3
10
20
30', '1', NULL, false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('26a268b9-2c03-4ed9-84ad-47919be5a123', '39ac24ec-7e54-4535-8a92-06533e71e479', '10, 10, 10 (orta 10) → 0', '3
10
10
10', '0', NULL, false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('fb28eb4a-66ff-46ec-8389-c7e5c1e7b21b', '39ac24ec-7e54-4535-8a92-06533e71e479', '1, 9, 10, 12 (orta 8) → 3', '4
1
9
10
12', '3', NULL, true, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercises (id, lesson_id, locale, title, instructions, programming_language, starter_code, hints, execution_mode, time_limit_ms, max_output_chars, status)
VALUES ('2e0d6a66-f131-4f8f-8476-259be5cc67a9', '07c4692f-ce69-435b-86a6-d4e81136a465', 'az', 'Bir sətirdəki ədədlərin cəmi və ən böyüyü', 'İstifadəçi tək bir sətirdə boşluqla ayrılmış tam ədədlər daxil edir (məsələn `10 4 25 8`). `.split()` ilə onları ayır, tam ədədlər siyahısına çevir və `Cəm: <cəm>, Maks: <maks>` formatında çap et.', 'python', 'hisseler = input().split()
ededler = []
# int-ə çevirib sum və max tap
', '["`for h in hisseler:` içində `ededler.append(int(h))` yaz.","Sonda `sum(ededler)` və `max(ededler)` istifadə et."]'::jsonb, 'pyodide_worker', 4000, 10000, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_solutions (exercise_id, solution_code) VALUES ('2e0d6a66-f131-4f8f-8476-259be5cc67a9', 'hisseler = input().split()
ededler = []
for h in hisseler:
    ededler.append(int(h))
print(f"Cəm: {sum(ededler)}, Maks: {max(ededler)}")') ON CONFLICT (exercise_id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('f68d059a-48ae-4d3d-8f3f-3aaa0b3b084b', '2e0d6a66-f131-4f8f-8476-259be5cc67a9', '10 4 25 8', '10 4 25 8', 'Cəm: 47, Maks: 25', NULL, false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('d999d0b1-b312-4b02-8020-2f4054d38c23', '2e0d6a66-f131-4f8f-8476-259be5cc67a9', 'Mənfi ədədlər: -5 -2 -10', '-5 -2 -10', 'Cəm: -17, Maks: -2', NULL, false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('b29005a8-aa2b-44cd-8c08-8ba44b22837a', '2e0d6a66-f131-4f8f-8476-259be5cc67a9', 'Tək ədəd: 42', '42', 'Cəm: 42, Maks: 42', NULL, true, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercises (id, lesson_id, locale, title, instructions, programming_language, starter_code, hints, execution_mode, time_limit_ms, max_output_chars, status)
VALUES ('c3c65afa-4f9c-4cca-8d33-ba85b6ddb55a', '07c4692f-ce69-435b-86a6-d4e81136a465', 'az', 'Sözlərin sırasını tərsinə çevir', 'İstifadəçi bir cümlə daxil edir (məsələn `Mən Python öyrənirəm`). Sözlərin sırasını tərsinə çevirib aralarında tək boşluqla çap et (`öyrənirəm Python Mən`). Hərfləri yox, məhz sözlərin sırasını tərsinə çevir!', 'python', 'cumle = input()
# split(), [::-1] və " ".join() istifadə et
', '["`sozler = input().split()` sözlərin siyahısını verir.","Siyahının tərsi `sozler[::-1]`-dir, birləşdirmək üçün `\" \".join(...)` işlət."]'::jsonb, 'pyodide_worker', 4000, 10000, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_solutions (exercise_id, solution_code) VALUES ('c3c65afa-4f9c-4cca-8d33-ba85b6ddb55a', 'sozler = input().split()
ters = sozler[::-1]
print(" ".join(ters))') ON CONFLICT (exercise_id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('b06712de-2243-4cdd-8691-9063965704a5', 'c3c65afa-4f9c-4cca-8d33-ba85b6ddb55a', 'Mən Python öyrənirəm', 'Mən Python öyrənirəm', 'öyrənirəm Python Mən', NULL, false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('52443fd8-4ab4-4051-8a69-e32ff7504cfd', 'c3c65afa-4f9c-4cca-8d33-ba85b6ddb55a', 'Salam Kodera', 'Salam Kodera', 'Kodera Salam', NULL, false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('2f778639-d7ee-4fa2-8eaf-6f452196035c', 'c3c65afa-4f9c-4cca-8d33-ba85b6ddb55a', 'Tək söz: Salam', 'Salam', 'Salam', NULL, true, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercises (id, lesson_id, locale, title, instructions, programming_language, starter_code, hints, execution_mode, time_limit_ms, max_output_chars, status)
VALUES ('8586062a-f068-40f0-80c9-beb363eae05e', '07c4692f-ce69-435b-86a6-d4e81136a465', 'az', 'Ən kiçik və ən böyük olmadan ortalama (Olimpiada qaydası)', 'İdman yarışında münsiflər bir sətirdə boşluqla ayrılmış ən azı 3 tam xal verirlər. Xalları kiçikdən böyüyə sırala (`sorted()`), ən kiçik (birinci) və ən böyük (sonuncu) xalı dilimləmə (`[1:-1]`) ilə kənarlaşdır və qalan xalların cəmini çap et.', 'python', 'hisseler = input().split()
# Ədəd siyahısına çevir, sorted() və [1:-1] ilə orta hissənin cəmini tap
', '["`sirali = sorted(xallar)` ilə sırala.","`sirali[1:-1]` həm ilk (ən kiçik), həm də son (ən böyük) elementi kənarlaşdırır."]'::jsonb, 'pyodide_worker', 4000, 10000, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_solutions (exercise_id, solution_code) VALUES ('8586062a-f068-40f0-80c9-beb363eae05e', 'hisseler = input().split()
xallar = []
for h in hisseler:
    xallar.append(int(h))
sirali = sorted(xallar)
orta_xallar = sirali[1:-1]
print(sum(orta_xallar))') ON CONFLICT (exercise_id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('98f9e214-d3f2-4444-8f5a-c6c3941742c4', '8586062a-f068-40f0-80c9-beb363eae05e', '10 2 8 5 9 → sıralı [2,5,8,9,10] → orta [5,8,9] → 22', '10 2 8 5 9', '22', NULL, false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('658a1551-24a9-45e8-8ec3-2f8abfd3f7ea', '8586062a-f068-40f0-80c9-beb363eae05e', '3 xal: 1 5 10 → 5', '1 5 10', '5', NULL, false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('e7a07d5b-ec54-4820-8c49-d4cea0347a62', '8586062a-f068-40f0-80c9-beb363eae05e', '4 xal: 7 7 7 7 → 14', '7 7 7 7', '14', NULL, true, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercises (id, lesson_id, locale, title, instructions, programming_language, starter_code, hints, execution_mode, time_limit_ms, max_output_chars, status)
VALUES ('27ed00d0-be45-4daf-855b-4658572921da', 'c91e4d5f-b672-499f-8637-36d54ba8d641', 'az', 'Fərqli (unikal) sözlərin sayı', 'İstifadəçi bir sətirdə boşluqla ayrılmış sözlər daxil edir. Bütün sözləri kiçik hərfə çevir (`.lower()`), `.split()` ilə ayır və neçə FƏRQLİ (unikal) söz olduğunu `set` vasitəsilə tapıb çap et.', 'python', 'sozler = input().lower().split()
# set() və len() ilə unikal söz sayını çap et
', '["Siyahını çoxluğa çevirmək üçün `unikal = set(sozler)` yaz.","Elementlərin sayını `len(unikal)` verir."]'::jsonb, 'pyodide_worker', 4000, 10000, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_solutions (exercise_id, solution_code) VALUES ('27ed00d0-be45-4daf-855b-4658572921da', 'sozler = input().lower().split()
unikal = set(sozler)
print(len(unikal))') ON CONFLICT (exercise_id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('5770194b-6bbc-40d1-8265-d5f736780a23', '27ed00d0-be45-4daf-855b-4658572921da', 'Alma alma nar ALMA → 2', 'Alma alma nar ALMA', '2', NULL, false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('07173cbe-7245-48c5-81fa-d3881e955dd0', '27ed00d0-be45-4daf-855b-4658572921da', 'bir iki uc → 3', 'bir iki uc', '3', NULL, false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('1a1335ec-58ff-4b7e-8137-e4fc69a47513', '27ed00d0-be45-4daf-855b-4658572921da', 'eyni söz 4 dəfə → 1', 'kod kod KOD Kod', '1', NULL, true, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercises (id, lesson_id, locale, title, instructions, programming_language, starter_code, hints, execution_mode, time_limit_ms, max_output_chars, status)
VALUES ('8bdc7339-fad5-4e82-8d69-a78920c8c692', 'c91e4d5f-b672-499f-8637-36d54ba8d641', 'az', 'İki siyahının ortaq elementləri', '1-ci sətirdə birinci qrupun adları, 2-ci sətirdə ikinci qrupun adları boşluqla ayrılaraq verilir. Hər iki qrupda olan ortaq adları əlifba sırası ilə (`sorted()`) tək sətirdə boşluqla ayrılmış şəkildə çap et. Ortaq ad yoxdursa `Yoxdur` çap et.', 'python', 'qrup1 = set(input().split())
qrup2 = set(input().split())
# Kəsişməni (&) tap və çap et
', '["Kəsişmə operatoru `&`-dir: `ortaq = sorted(qrup1 & qrup2)`.","`if len(ortaq) == 0:` olduqda `\"Yoxdur\"`, əks halda `\" \".join(ortaq)` çap et."]'::jsonb, 'pyodide_worker', 4000, 10000, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_solutions (exercise_id, solution_code) VALUES ('8bdc7339-fad5-4e82-8d69-a78920c8c692', 'qrup1 = set(input().split())
qrup2 = set(input().split())
ortaq = sorted(qrup1 & qrup2)
if len(ortaq) == 0:
    print("Yoxdur")
else:
    print(" ".join(ortaq))') ON CONFLICT (exercise_id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('ad54657f-0457-43fa-8097-4ef5cd458653', '8bdc7339-fad5-4e82-8d69-a78920c8c692', 'Aysel Murad Orxan / Orxan Ləman Aysel → Aysel Orxan', 'Aysel Murad Orxan
Orxan Ləman Aysel', 'Aysel Orxan', NULL, false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('134fed16-c226-48d5-8596-485b97744b37', '8bdc7339-fad5-4e82-8d69-a78920c8c692', 'Ortaq yoxdur', 'Aysel Murad
Orxan Ləman', 'Yoxdur', NULL, false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('2edda59e-a19b-4f3d-8c72-17d62a90cb50', '8bdc7339-fad5-4e82-8d69-a78920c8c692', 'Tək ortaq: Eli', 'Eli Veli
Eli', 'Eli', NULL, true, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercises (id, lesson_id, locale, title, instructions, programming_language, starter_code, hints, execution_mode, time_limit_ms, max_output_chars, status)
VALUES ('ff912664-208f-4733-82df-f49a42018339', 'c91e4d5f-b672-499f-8637-36d54ba8d641', 'az', 'Kortej açılışı ilə ən uzaq nöqtə', 'Əvvəl N (N ≥ 1), sonra N sətirdə `x y` koordinatları (boşluqla ayrılmış iki tam ədəd) verilir. Hər nöqtəni `(x, y)` korteji kimi siyahıya yığ. Sonra kortej açılışı (`for x, y in noqteler:`) ilə koordinat başlanğıcından kvadrat məsafəsi (`x*x + y*y`) ən böyük olan nöqtəni `(x, y)` kimi çap et.', 'python', 'n = int(input())
noqteler = []
# (x, y) kortejlərini yığ və x*x + y*y ən böyük olanı tap
', '["Korteji əlavə edərkən ikiqat mötərizəyə diqqət et: `noqteler.append((x, y))`.","`for x, y in noqteler:` hər korteji avtomatik `x` və `y` dəyişənlərinə açır."]'::jsonb, 'pyodide_worker', 4000, 10000, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_solutions (exercise_id, solution_code) VALUES ('ff912664-208f-4733-82df-f49a42018339', 'n = int(input())
noqteler = []
for i in range(n):
    h = input().split()
    noqteler.append((int(h[0]), int(h[1])))
en_uzaq = noqteler[0]
for x, y in noqteler:
    ex, ey = en_uzaq
    if x * x + y * y > ex * ex + ey * ey:
        en_uzaq = (x, y)
print(en_uzaq)') ON CONFLICT (exercise_id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('e0b300e2-9ab4-4cd8-86ca-7924d3798ba6', 'ff912664-208f-4733-82df-f49a42018339', '(1,2), (3,4), (2,2) → (3, 4)', '3
1 2
3 4
2 2', '(3, 4)', NULL, false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('163e82b3-2686-4d6b-80e6-0e567e96b990', 'ff912664-208f-4733-82df-f49a42018339', 'Mənfi koordinat: (-5, 0) və (3, 3) → (-5, 0)', '2
-5 0
3 3', '(-5, 0)', NULL, false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercises (id, lesson_id, locale, title, instructions, programming_language, starter_code, hints, execution_mode, time_limit_ms, max_output_chars, status)
VALUES ('160101e2-a855-4203-8e22-3d698d2d826e', '39c6f156-3eb5-4564-84ec-a9c105720431', 'az', 'Valyuta məzənnə sorğusu', 'Məzənnə lüğəti verilib: `mez = {"USD": 1.7, "EUR": 1.85, "TRY": 0.05}`. İstifadəçi valyuta kodunu (məsələn `USD` və ya `GBP`) daxil edir. Kod lüğətdə varsa məzənnəsini, yoxdursa `Tapılmadı` çap et.', 'python', 'mez = {"USD": 1.7, "EUR": 1.85, "TRY": 0.05}
kod = input().strip()
# get() və ya in ilə yoxla
', '["`mez.get(kod, \"Tapılmadı\")` bir sətirdə həm axtarır, həm də yoxdursa mesaj qaytarır.","Alternativ olaraq `if kod in mez:` ilə də yaza bilərsən."]'::jsonb, 'pyodide_worker', 4000, 10000, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_solutions (exercise_id, solution_code) VALUES ('160101e2-a855-4203-8e22-3d698d2d826e', 'mez = {"USD": 1.7, "EUR": 1.85, "TRY": 0.05}
kod = input().strip()
print(mez.get(kod, "Tapılmadı"))') ON CONFLICT (exercise_id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('afe58d10-d98a-4bf0-89b3-4c02be05dd77', '160101e2-a855-4203-8e22-3d698d2d826e', 'USD → 1.7', 'USD', '1.7', NULL, false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('fd00ea97-dca8-4b64-8daa-498d0093360b', '160101e2-a855-4203-8e22-3d698d2d826e', 'GBP → Tapılmadı', 'GBP', 'Tapılmadı', NULL, false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('6b932ac8-81d4-4581-80be-c949eaee1b7a', '160101e2-a855-4203-8e22-3d698d2d826e', 'EUR → 1.85', 'EUR', '1.85', NULL, true, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercises (id, lesson_id, locale, title, instructions, programming_language, starter_code, hints, execution_mode, time_limit_ms, max_output_chars, status)
VALUES ('f3a93f8e-7545-4849-87c2-6df427ec3cb1', '39c6f156-3eb5-4564-84ec-a9c105720431', 'az', 'Söz tezliyi sayğacı', 'İstifadəçi bir sətirdə boşluqla ayrılmış sözlər daxil edir. Hər sözün neçə dəfə təkrarlandığını lüğətdə hesabla və ilk rast gəlinmə sırası ilə hər sözü `<söz>: <say>` formatında ayrı sətirdə çap et.', 'python', 'sozler = input().split()
say = {}
# get(s, 0) + 1 ilə say və items() ilə çap et
', '["`for s in sozler:` içində `say[s] = say.get(s, 0) + 1` yaz.","`for s, eded in say.items():` ilə nəticəni çap et."]'::jsonb, 'pyodide_worker', 4000, 10000, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_solutions (exercise_id, solution_code) VALUES ('f3a93f8e-7545-4849-87c2-6df427ec3cb1', 'sozler = input().split()
say = {}
for s in sozler:
    say[s] = say.get(s, 0) + 1
for s, eded in say.items():
    print(f"{s}: {eded}")') ON CONFLICT (exercise_id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('a14c1464-1bb2-439a-8ba6-16ae31beacde', 'f3a93f8e-7545-4849-87c2-6df427ec3cb1', 'a b a c b a', 'a b a c b a', 'a: 3
b: 2
c: 1', NULL, false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('b309a1a9-9071-4236-8280-ac4be4aaa7e1', 'f3a93f8e-7545-4849-87c2-6df427ec3cb1', 'kod kod', 'kod kod', 'kod: 2', NULL, false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('cd9976b6-1954-4614-88a5-49d900b5982d', 'f3a93f8e-7545-4849-87c2-6df427ec3cb1', 'x y z', 'x y z', 'x: 1
y: 1
z: 1', NULL, true, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercises (id, lesson_id, locale, title, instructions, programming_language, starter_code, hints, execution_mode, time_limit_ms, max_output_chars, status)
VALUES ('019b6f85-7a92-4b5c-8d26-c4bdd6931a20', '39c6f156-3eb5-4564-84ec-a9c105720431', 'az', 'Mağaza sifarişinin ümumi məbləği', 'Qiymət cədvəli: `qiymet = {"alma": 2, "çörək": 1, "pendir": 6, "süd": 3}`. İstifadəçi əvvəl N, sonra N sətirdə `<məhsul> <say>` (məsələn `alma 3`) daxil edir. Əgər məhsul cədvəldə varsa `qiymet[mehsul] * say` məbləğini ümumi cəmə əlavə et, yoxdursa ötür (`0` say). Sonda ümumi məbləği çap et.', 'python', 'qiymet = {"alma": 2, "çörək": 1, "pendir": 6, "süd": 3}
n = int(input())
cem = 0
# N sətri oxu və cəmi hesabla
', '["`h = input().split()` ilə sətri iki hissəyə ayır: `ad = h[0]`, `miqdar = int(h[1])`.","`qiymet.get(ad, 0) * miqdar` ifadəsini `cem`-ə əlavə et."]'::jsonb, 'pyodide_worker', 4000, 10000, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_solutions (exercise_id, solution_code) VALUES ('019b6f85-7a92-4b5c-8d26-c4bdd6931a20', 'qiymet = {"alma": 2, "çörək": 1, "pendir": 6, "süd": 3}
n = int(input())
cem = 0
for i in range(n):
    h = input().split()
    ad = h[0]
    miqdar = int(h[1])
    cem = cem + qiymet.get(ad, 0) * miqdar
print(cem)') ON CONFLICT (exercise_id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('4a44f64d-3cc9-4f1e-847e-5acf2e6d53dc', '019b6f85-7a92-4b5c-8d26-c4bdd6931a20', 'alma 3 + pendir 1 → 12', '2
alma 3
pendir 1', '12', NULL, false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('b9634e7f-5b01-404b-8f57-ae60a9580592', '019b6f85-7a92-4b5c-8d26-c4bdd6931a20', 'Olmayan məhsul ötürülür: çay 5 + süd 2 → 6', '2
çay 5
süd 2', '6', NULL, false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercises (id, lesson_id, locale, title, instructions, programming_language, starter_code, hints, execution_mode, time_limit_ms, max_output_chars, status)
VALUES ('d3d0c7e7-dd72-42dc-8704-aa84be1b8354', 'f06ee23c-d08c-44c6-86c0-ebb560b4c723', 'az', '2x2 cədvəlin (matrisin) bütün ədədlərinin cəmi', '2 sətir verilir, hər sətirdə boşluqla ayrılmış 2 tam ədəd var. Onları iç-içə siyahı (`[[a, b], [c, d]]`) kimi yığ və bütün 4 ədədin cəmini çap et.', 'python', 'matris = []
# 2 sətri oxuyub matris-ə əlavə et və bütün elementlərin cəmini tap
', '["Hər sətri `[int(h[0]), int(h[1])]` kimi `matris.append(...)` et.","İç-içə dövrlə (`for setir in matris:` → `for x in setir:`) cəmi hesabla."]'::jsonb, 'pyodide_worker', 4000, 10000, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_solutions (exercise_id, solution_code) VALUES ('d3d0c7e7-dd72-42dc-8704-aa84be1b8354', 'matris = []
for i in range(2):
    h = input().split()
    matris.append([int(h[0]), int(h[1])])
cem = 0
for setir in matris:
    for x in setir:
        cem = cem + x
print(cem)') ON CONFLICT (exercise_id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('3eaa9533-57c7-4997-89f8-d472d9bc478d', 'd3d0c7e7-dd72-42dc-8704-aa84be1b8354', '1 2 / 3 4 → 10', '1 2
3 4', '10', NULL, false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('ed239887-40ef-441e-8f88-f907c50922c0', 'd3d0c7e7-dd72-42dc-8704-aa84be1b8354', '10 -5 / 0 8 → 13', '10 -5
0 8', '13', NULL, false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercises (id, lesson_id, locale, title, instructions, programming_language, starter_code, hints, execution_mode, time_limit_ms, max_output_chars, status)
VALUES ('4f32e79b-89bb-47fe-87a5-2e93e74d1958', 'f06ee23c-d08c-44c6-86c0-ebb560b4c723', 'az', 'Modul 5 Layihəsi: Sinif Jurnalı və Əlaçı Tələbə', 'Əvvəl N (N ≥ 1), sonra N sətirdə `<ad> <bal>` (məsələn `Aysel 90`) daxil edilir. Eyni tələbənin adı bir neçə dəfə gələ bilər!
1) Hər tələbənin bütün ballarını `jurnal` lüğətindəki siyahıya yığ (`{"Aysel": [90, 100], ...}`).
2) Hər tələbə üçün ilk gəliş sırası ilə `<ad>: <orta>` çap et (`orta = round(sum(ballar) / len(ballar), 1)`).
3) Ən sonda `Lider: <ad>` formatında ən yüksək orta bala sahib tələbənin adını çap et.', 'python', 'n = int(input())
jurnal = {}
# 1) Balları jurnal[ad] siyahısına yığ
# 2) Hər tələbənin round(orta, 1) dəyərini çap et və lideri tap
', '["`if ad not in jurnal: jurnal[ad] = []` yazdıqdan sonra `jurnal[ad].append(bal)` et.","`orta = round(sum(ballar) / len(ballar), 1)` ilə ortalamanı tap və `lider_orta` ilə müqayisə et."]'::jsonb, 'pyodide_worker', 4000, 10000, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_solutions (exercise_id, solution_code) VALUES ('4f32e79b-89bb-47fe-87a5-2e93e74d1958', 'n = int(input())
jurnal = {}
for i in range(n):
    h = input().split()
    ad = h[0]
    bal = int(h[1])
    if ad not in jurnal:
        jurnal[ad] = []
    jurnal[ad].append(bal)
lider_ad = ""
lider_orta = -1.0
for ad, ballar in jurnal.items():
    orta = round(sum(ballar) / len(ballar), 1)
    print(f"{ad}: {orta}")
    if orta > lider_orta:
        lider_orta = orta
        lider_ad = ad
print(f"Lider: {lider_ad}")') ON CONFLICT (exercise_id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('33ff68b9-8b9c-4593-8781-0fcf682aaac7', '4f32e79b-89bb-47fe-87a5-2e93e74d1958', 'Aysel (90,100) və Murad (80) → Lider Aysel', '3
Aysel 90
Murad 80
Aysel 100', 'Aysel: 95.0
Murad: 80.0
Lider: Aysel', NULL, false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('3de13d2d-a2b0-4a69-8617-0c1dd3cfc07f', '4f32e79b-89bb-47fe-87a5-2e93e74d1958', 'Ləman bir neçə balla keçir', '4
Orxan 70
Ləman 85
Orxan 80
Ləman 95', 'Orxan: 75.0
Ləman: 90.0
Lider: Ləman', NULL, false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('d6a3170c-de23-4664-82e5-f641a4067b01', '4f32e79b-89bb-47fe-87a5-2e93e74d1958', 'Tək tələbə', '2
Nigar 80
Nigar 85', 'Nigar: 82.5
Lider: Nigar', NULL, true, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercises (id, lesson_id, locale, title, instructions, programming_language, starter_code, hints, execution_mode, time_limit_ms, max_output_chars, status)
VALUES ('b2e93d23-4fc3-4469-8edc-8000c9557314', 'a736ad27-b438-4985-811f-c907175a9c53', 'az', 'Düzbucaqlının sahəsi funksiyası', '`sahe(en, uzunluq)` adlı funksiya yaz — iki ədədin hasilini `return` etsin (`print` yox, `return`!). Sonra istifadəçidən iki tam ədəd oxu və funksiyanı çağırıb nəticəsini çap et.', 'python', 'def sahe(en, uzunluq):
    # hasili return et

a = int(input())
b = int(input())
print(sahe(a, b))
', '["Funksiyanın içində `return en * uzunluq` yaz.","Test həm çıxışı, həm də `sahe` funksiyasının özünü yoxlayır."]'::jsonb, 'pyodide_worker', 4000, 10000, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_solutions (exercise_id, solution_code) VALUES ('b2e93d23-4fc3-4469-8edc-8000c9557314', 'def sahe(en, uzunluq):
    return en * uzunluq

a = int(input())
b = int(input())
print(sahe(a, b))') ON CONFLICT (exercise_id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('2bee593a-eff3-43cd-8f1a-f7f7d9349c40', 'b2e93d23-4fc3-4469-8edc-8000c9557314', '4 və 5 → 20', '4
5', '20', 'assert sahe(3, 7) == 21', false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('4de184d3-9a7a-4e8f-87e1-41d693b1486d', 'b2e93d23-4fc3-4469-8edc-8000c9557314', '10 və 0 → 0', '10
0', '0', 'assert sahe(6, 6) == 36', false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercises (id, lesson_id, locale, title, instructions, programming_language, starter_code, hints, execution_mode, time_limit_ms, max_output_chars, status)
VALUES ('1eb74d8f-2664-4b5f-8824-c8e569ec81ef', 'a736ad27-b438-4985-811f-c907175a9c53', 'az', 'Cütdürmü? (bool qaytaran funksiya)', '`cutdur(n)` adlı funksiya yaz: əgər `n` cüt ədəddirsə `True`, təkdirsə `False` `return` etsin. Sonra istifadəçidən bir tam ədəd oxu və `print(cutdur(x))` ilə nəticəni çap et.', 'python', 'def cutdur(n):
    # True və ya False return et

x = int(input())
print(cutdur(x))
', '["`return n % 2 == 0` və ya `if n % 2 == 0: return True else: return False` yaza bilərsən."]'::jsonb, 'pyodide_worker', 4000, 10000, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_solutions (exercise_id, solution_code) VALUES ('1eb74d8f-2664-4b5f-8824-c8e569ec81ef', 'def cutdur(n):
    return n % 2 == 0

x = int(input())
print(cutdur(x))') ON CONFLICT (exercise_id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('1e76a9fa-0af0-4b7d-82e6-5d8ac934e759', '1eb74d8f-2664-4b5f-8824-c8e569ec81ef', '8 → True', '8', 'True', 'assert cutdur(14) is True and cutdur(7) is False', false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('851eec49-fc69-49fd-870d-8b9b7f583c4a', '1eb74d8f-2664-4b5f-8824-c8e569ec81ef', '5 → False', '5', 'False', NULL, false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercises (id, lesson_id, locale, title, instructions, programming_language, starter_code, hints, execution_mode, time_limit_ms, max_output_chars, status)
VALUES ('e7e960a5-e1f6-4270-8e2d-df4c2a91eea3', 'a736ad27-b438-4985-811f-c907175a9c53', 'az', 'Siyahıdakı cüt ədədlərin cəmi funksiyası', '`cut_cem(siyahi)` adlı funksiya yaz — siyahıdakı yalnız cüt ədədlərin cəmini hesablayıb `return` etsin. Sonra bir sətirdə boşluqla ayrılmış tam ədədləri oxu, ədəd siyahısına çevir və `print(cut_cem(ededler))` ilə çap et.', 'python', 'def cut_cem(siyahi):
    # cüt ədədlərin cəmini return et

hisseler = input().split()
# ədəd siyahısına çevir və cut_cem çağır
', '["`return cem` mütləq `for` dövründən kənarda (4 boşluqla) olmalıdır."]'::jsonb, 'pyodide_worker', 4000, 10000, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_solutions (exercise_id, solution_code) VALUES ('e7e960a5-e1f6-4270-8e2d-df4c2a91eea3', 'def cut_cem(siyahi):
    cem = 0
    for x in siyahi:
        if x % 2 == 0:
            cem = cem + x
    return cem

ededler = []
for h in input().split():
    ededler.append(int(h))
print(cut_cem(ededler))') ON CONFLICT (exercise_id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('ed369b1c-b337-461e-8782-513fb8a4ce90', 'e7e960a5-e1f6-4270-8e2d-df4c2a91eea3', '1 2 3 4 6 → 12', '1 2 3 4 6', '12', 'assert cut_cem([2, 5, 8]) == 10', false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('48cabd91-a5fd-4a7e-81f8-5818c65993b2', 'e7e960a5-e1f6-4270-8e2d-df4c2a91eea3', '1 3 5 → 0', '1 3 5', '0', NULL, false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercises (id, lesson_id, locale, title, instructions, programming_language, starter_code, hints, execution_mode, time_limit_ms, max_output_chars, status)
VALUES ('060d33fd-6f82-42f4-85fc-ce78b05d5efa', '76629bce-8a61-477f-854d-58829604ed2a', 'az', 'Endirimli qiymət funksiyası (default parametr)', '`endirimli_qiymet(qiymet, faiz=10)` adlı funksiya yaz — `qiymet - qiymet * faiz / 100` dəyərini `return` etsin. İstifadəçidən bir qiymət (`float`) oxu; əvvəl funksiyanı yalnız `qiymet` ilə (10% default endirimlə), ikinci sətirdə isə `25` faiz endirimlə çağırıb çap et.', 'python', 'def endirimli_qiymet(qiymet, faiz=10):
    # hesabla və return et

q = float(input())
print(endirimli_qiymet(q))
print(endirimli_qiymet(q, 25))
', '["Başlıq: `def endirimli_qiymet(qiymet, faiz=10):`.","İçində `return qiymet - qiymet * faiz / 100` yaz."]'::jsonb, 'pyodide_worker', 4000, 10000, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_solutions (exercise_id, solution_code) VALUES ('060d33fd-6f82-42f4-85fc-ce78b05d5efa', 'def endirimli_qiymet(qiymet, faiz=10):
    return qiymet - qiymet * faiz / 100

q = float(input())
print(endirimli_qiymet(q))
print(endirimli_qiymet(q, 25))') ON CONFLICT (exercise_id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('a7cdcf29-d73d-443c-8e6d-c9f1a16c81fc', '060d33fd-6f82-42f4-85fc-ce78b05d5efa', '200 → 180.0 və 150.0', '200', '180.0
150.0', 'assert endirimli_qiymet(100) == 90.0 and endirimli_qiymet(100, 50) == 50.0', false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('ec1b3016-d6d6-4745-8e1b-7bbda5f0b34f', '060d33fd-6f82-42f4-85fc-ce78b05d5efa', '80 → 72.0 və 60.0', '80', '72.0
60.0', NULL, false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercises (id, lesson_id, locale, title, instructions, programming_language, starter_code, hints, execution_mode, time_limit_ms, max_output_chars, status)
VALUES ('45ebaf92-e2aa-40b0-8224-05ff85f04bcd', '76629bce-8a61-477f-854d-58829604ed2a', 'az', 'Tam bölmə və qalığı birlikdə qaytar', '`bol_ve_qaliq(a, b)` adlı funksiya yaz — `a // b` və `a % b` dəyərlərini birlikdə `return` etsin. İstifadəçidən iki tam ədəd oxu, funksiyanı çağır və `Tam: <tam>, Qalıq: <qalıq>` çap et.', 'python', 'def bol_ve_qaliq(a, b):
    # tam və qalığı return et

a = int(input())
b = int(input())
', '["Funksiyada `return a // b, a % b` yaz.","`tam, qaliq = bol_ve_qaliq(a, b)` ilə qəbul et."]'::jsonb, 'pyodide_worker', 4000, 10000, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_solutions (exercise_id, solution_code) VALUES ('45ebaf92-e2aa-40b0-8224-05ff85f04bcd', 'def bol_ve_qaliq(a, b):
    return a // b, a % b

a = int(input())
b = int(input())
tam, qaliq = bol_ve_qaliq(a, b)
print(f"Tam: {tam}, Qalıq: {qaliq}")') ON CONFLICT (exercise_id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('65ec0899-9de2-40e1-8327-db3df4fa0046', '45ebaf92-e2aa-40b0-8224-05ff85f04bcd', '17 və 5 → Tam: 3, Qalıq: 2', '17
5', 'Tam: 3, Qalıq: 2', 'assert bol_ve_qaliq(20, 6) == (3, 2)', false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('afd8e5a2-248b-469a-86a4-1cf20bcca403', '45ebaf92-e2aa-40b0-8224-05ff85f04bcd', '10 və 2 → Tam: 5, Qalıq: 0', '10
2', 'Tam: 5, Qalıq: 0', NULL, false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercises (id, lesson_id, locale, title, instructions, programming_language, starter_code, hints, execution_mode, time_limit_ms, max_output_chars, status)
VALUES ('4f2d0cae-804f-4f18-8f03-e7d8b37779a0', '76629bce-8a61-477f-854d-58829604ed2a', 'az', 'Siyahı statistikası (cəm, min, maks)', '`statistika(siyahi)` funksiyası yaz — siyahının `(sum, min, max)` üçlüyünü `return` etsin. Bir sətirdə boşluqla ayrılmış tam ədədləri oxu, siyahıya çevir, funksiyadan qayıdan 3 dəyəri açılışla qəbul edib `<cəm> <min> <maks>` çap et.', 'python', 'def statistika(siyahi):
    # sum, min, max qaytar
', '["`return sum(siyahi), min(siyahi), max(siyahi)` yaz."]'::jsonb, 'pyodide_worker', 4000, 10000, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_solutions (exercise_id, solution_code) VALUES ('4f2d0cae-804f-4f18-8f03-e7d8b37779a0', 'def statistika(siyahi):
    return sum(siyahi), min(siyahi), max(siyahi)

ededler = []
for h in input().split():
    ededler.append(int(h))
c, mn, mx = statistika(ededler)
print(c, mn, mx)') ON CONFLICT (exercise_id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('b7325391-1f4a-4117-8ad8-864e73392b01', '4f2d0cae-804f-4f18-8f03-e7d8b37779a0', '10 5 20 → 35 5 20', '10 5 20', '35 5 20', 'assert statistika([1, 2, 3]) == (6, 1, 3)', false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('a83928bf-04f8-45c3-8bf6-118ed7721517', '4f2d0cae-804f-4f18-8f03-e7d8b37779a0', '7 7 → 14 7 7', '7 7', '14 7 7', NULL, false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercises (id, lesson_id, locale, title, instructions, programming_language, starter_code, hints, execution_mode, time_limit_ms, max_output_chars, status)
VALUES ('d3958b1c-617d-4afb-8d66-25fa29ca96de', 'dda1b341-54a6-431b-8114-6f301103d532', 'az', 'Sözləri uzunluğuna görə sırala (lambda)', 'İstifadəçi bir sətirdə boşluqla ayrılmış sözlər daxil edir. `sorted(..., key=lambda s: len(s))` istifadə edərək sözləri qısadan uzuna doğru sırala və boşluqla birləşdirib çap et.', 'python', 'sozler = input().split()
# sorted və key=lambda ilə sırala
', '["`sirali = sorted(sozler, key=lambda s: len(s))` yaz.","Sonda `\" \".join(sirali)` ilə çap et."]'::jsonb, 'pyodide_worker', 4000, 10000, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_solutions (exercise_id, solution_code) VALUES ('d3958b1c-617d-4afb-8d66-25fa29ca96de', 'sozler = input().split()
sirali = sorted(sozler, key=lambda s: len(s))
print(" ".join(sirali))') ON CONFLICT (exercise_id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('47ce7f14-5b18-42c4-815e-c5b5ca040237', 'd3958b1c-617d-4afb-8d66-25fa29ca96de', 'proqram kod python → kod python proqram', 'proqram kod python', 'kod python proqram', NULL, false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('4d912efb-e821-45ff-845d-cba5b5328fc0', 'd3958b1c-617d-4afb-8d66-25fa29ca96de', 'alma su nar → su nar alma', 'alma su nar', 'su nar alma', NULL, false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercises (id, lesson_id, locale, title, instructions, programming_language, starter_code, hints, execution_mode, time_limit_ms, max_output_chars, status)
VALUES ('47445a4f-ce7e-430e-825e-49d18fa4b594', 'dda1b341-54a6-431b-8114-6f301103d532', 'az', 'Rekursiya ilə rəqəmlərin cəmi', '`reqem_cemi(n)` adlı REKURSİV funksiya yaz (n ≥ 0): baza halı `n < 10` olduqda `n`-in özünü qaytarsın; əks halda `(n % 10) + reqem_cemi(n // 10)` qaytarsın. İstifadəçidən tam ədəd oxu və funksiyanın nəticəsini çap et.', 'python', 'def reqem_cemi(n):
    # baza halı: n < 10
    # rekursiv addım: (n % 10) + reqem_cemi(n // 10)

print(reqem_cemi(int(input())))
', '["`if n < 10: return n` baza halıdır.","Sonra `return (n % 10) + reqem_cemi(n // 10)` yaz."]'::jsonb, 'pyodide_worker', 4000, 10000, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_solutions (exercise_id, solution_code) VALUES ('47445a4f-ce7e-430e-825e-49d18fa4b594', 'def reqem_cemi(n):
    if n < 10:
        return n
    return (n % 10) + reqem_cemi(n // 10)

print(reqem_cemi(int(input())))') ON CONFLICT (exercise_id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('1557ef59-467c-4642-8151-015b1c28b7c5', '47445a4f-ce7e-430e-825e-49d18fa4b594', '1234 → 10', '1234', '10', 'assert reqem_cemi(905) == 14 and reqem_cemi(7) == 7', false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('159767ab-4e03-45f8-829b-96b8410bb36d', '47445a4f-ce7e-430e-825e-49d18fa4b594', '0 → 0', '0', '0', NULL, false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercises (id, lesson_id, locale, title, instructions, programming_language, starter_code, hints, execution_mode, time_limit_ms, max_output_chars, status)
VALUES ('b33545c0-46a5-4efd-83ec-287d82db165a', '0939359d-2dc2-4c37-8c05-2c883e8ae159', 'az', 'Modul 6 Layihəsi: Sifariş və Çek Hesablayıcı', 'Dərsdəki 3 funksiyanı dəqiq adlarla yaz:
1) `ara_cem(qiymetler)`
2) `endirim_faizi(mebleg, vip=False)` (mebleg >= 100 → 10%, əks halda 0%; vip True olarsa +5%)
3) `yekun_hesabla(qiymetler, vip=False)`

Sonra 1-ci sətirdə boşluqla ayrılmış tam qiymətləri, 2-ci sətirdə `"vip"` və ya `"adi"` sözünü oxu və `yekun_hesabla` funksiyasının nəticəsini çap et.', 'python', 'def ara_cem(qiymetler):
    pass

def endirim_faizi(mebleg, vip=False):
    pass

def yekun_hesabla(qiymetler, vip=False):
    pass

# Girişi oxu və yekun_hesabla nəticəsini çap et
', '["`if vip:` yoxlamasını `elif` yox, ayrıca `if` kimi yaz ki, 100+ AZN olan VIP müştəri həm 10%, həm də +5% (cəmi 15%) alsın!"]'::jsonb, 'pyodide_worker', 4000, 10000, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_solutions (exercise_id, solution_code) VALUES ('b33545c0-46a5-4efd-83ec-287d82db165a', 'def ara_cem(qiymetler):
    return sum(qiymetler)

def endirim_faizi(mebleg, vip=False):
    faiz = 0
    if mebleg >= 100:
        faiz = 10
    if vip:
        faiz = faiz + 5
    return faiz

def yekun_hesabla(qiymetler, vip=False):
    cem = ara_cem(qiymetler)
    faiz = endirim_faizi(cem, vip=vip)
    return round(cem - cem * faiz / 100, 2)

qiymetler = []
for h in input().split():
    qiymetler.append(int(h))
status = input().strip()
print(yekun_hesabla(qiymetler, vip=(status == "vip")))') ON CONFLICT (exercise_id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('340001cc-9165-4314-8b33-66672dac99d5', 'b33545c0-46a5-4efd-83ec-287d82db165a', '50 70 / vip → 102.0 (15% endirim)', '50 70
vip', '102.0', 'assert endirim_faizi(120, True) == 15 and endirim_faizi(80, True) == 5 and endirim_faizi(80) == 0', false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('d843591c-d560-4502-8f63-9b2226b2e12d', 'b33545c0-46a5-4efd-83ec-287d82db165a', '50 70 / adi → 108.0 (10% endirim)', '50 70
adi', '108.0', NULL, false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('b0519de4-e7c5-4729-8dc1-e09d97547770', 'b33545c0-46a5-4efd-83ec-287d82db165a', '30 40 / vip → 66.5 (5% endirim)', '30 40
vip', '66.5', NULL, false, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercises (id, lesson_id, locale, title, instructions, programming_language, starter_code, hints, execution_mode, time_limit_ms, max_output_chars, status)
VALUES ('7f1e4102-ab7a-44c0-8f41-c5f10e30817e', 'f09bc33c-1378-4d4e-8207-a0a4a5d3e8b2', 'az', 'Qutuların sayı (math.ceil)', '1-ci sətirdə ümumi məhsul sayı, 2-ci sətirdə bir qutunun tutumu verilir. Bütün məhsulları yerləşdirmək üçün ən azı neçə qutu lazım olduğunu `math.ceil()` ilə tapıb çap et.', 'python', 'import math
mehsul = int(input())
tutum = int(input())
# math.ceil ilə qutu sayını çap et
', '["`math.ceil(mehsul / tutum)` yaz."]'::jsonb, 'pyodide_worker', 4000, 10000, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_solutions (exercise_id, solution_code) VALUES ('7f1e4102-ab7a-44c0-8f41-c5f10e30817e', 'import math
mehsul = int(input())
tutum = int(input())
print(math.ceil(mehsul / tutum))') ON CONFLICT (exercise_id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('a6145183-74ef-4351-8e71-2bb9cbbaa4a4', '7f1e4102-ab7a-44c0-8f41-c5f10e30817e', '17 məhsul, tutum 5 → 4', '17
5', '4', NULL, false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('2d6b5c6b-f431-42ce-89e8-67fe232e47ed', '7f1e4102-ab7a-44c0-8f41-c5f10e30817e', '20 məhsul, tutum 5 → 4', '20
5', '4', NULL, false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('a2c48eca-473b-4e3c-8bc2-d6cfe7e7e96b', '7f1e4102-ab7a-44c0-8f41-c5f10e30817e', '1 məhsul, tutum 10 → 1', '1
10', '1', NULL, true, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercises (id, lesson_id, locale, title, instructions, programming_language, starter_code, hints, execution_mode, time_limit_ms, max_output_chars, status)
VALUES ('a99813de-0d2f-42c3-88c1-43f6902be81c', 'f09bc33c-1378-4d4e-8207-a0a4a5d3e8b2', 'az', 'JSON sətirindən qiymət hesablamaq', 'İstifadəçi tək sətirdə JSON formatında məhsul məlumatı daxil edir, məsələn `{"ad": "Kitab", "qiymet": 12, "say": 3}`. `json.loads()` ilə onu lüğətə çevir və `<ad>: <qiymet * say>` formatında çap et.', 'python', 'import json
metn = input()
# json.loads ilə oxu və hesabla
', '["`d = json.loads(input())` lüğət qaytarır.","`d[\"qiymet\"] * d[\"say\"]` hasilini hesabla."]'::jsonb, 'pyodide_worker', 4000, 10000, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_solutions (exercise_id, solution_code) VALUES ('a99813de-0d2f-42c3-88c1-43f6902be81c', 'import json
d = json.loads(input())
print(f"{d[''ad'']}: {d[''qiymet''] * d[''say'']}")') ON CONFLICT (exercise_id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('7c6d82b1-2ba7-4732-8191-59abf3093738', 'a99813de-0d2f-42c3-88c1-43f6902be81c', 'Kitab 12 * 3 → Kitab: 36', '{"ad": "Kitab", "qiymet": 12, "say": 3}', 'Kitab: 36', NULL, false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('37c1f00d-4013-4a68-8edb-12546f031be0', 'a99813de-0d2f-42c3-88c1-43f6902be81c', 'Qələm 2 * 10 → Qələm: 20', '{"ad": "Qələm", "qiymet": 2, "say": 10}', 'Qələm: 20', NULL, false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercises (id, lesson_id, locale, title, instructions, programming_language, starter_code, hints, execution_mode, time_limit_ms, max_output_chars, status)
VALUES ('1e1a0b2b-fc99-47f2-8077-0e88d1a0fcb4', 'd9953ab3-50c9-436b-8d9d-4058016a683f', 'az', 'Modul quruluşu: çevrənin uzunluğu və sahəsi', '`math` modulunu import et. `cevre_uzunlugu(r)` (`round(2 * math.pi * r, 2)`) və `daire_sahesi(r)` (`round(math.pi * r * r, 2)`) adlı iki funksiya yaz. `if __name__ == "__main__":` blokunun içində istifadəçidən `r` (`float`) oxu və iki ayrı sətirdə əvvəl uzunluğu, sonra sahəni çap et.', 'python', 'import math

def cevre_uzunlugu(r):
    pass

def daire_sahesi(r):
    pass

if __name__ == "__main__":
    r = float(input())
    # uzunluq və sahəni çap et
', '["`math.pi` sabitindən və `round(..., 2)` funksiyasından istifadə et."]'::jsonb, 'pyodide_worker', 4000, 10000, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_solutions (exercise_id, solution_code) VALUES ('1e1a0b2b-fc99-47f2-8077-0e88d1a0fcb4', 'import math

def cevre_uzunlugu(r):
    return round(2 * math.pi * r, 2)

def daire_sahesi(r):
    return round(math.pi * r * r, 2)

if __name__ == "__main__":
    r = float(input())
    print(cevre_uzunlugu(r))
    print(daire_sahesi(r))') ON CONFLICT (exercise_id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('0e34a6b9-ec63-4267-8037-a552f8a6f086', '1e1a0b2b-fc99-47f2-8077-0e88d1a0fcb4', 'r = 10 → 62.83 və 314.16', '10', '62.83
314.16', 'assert cevre_uzunlugu(0) == 0.0 and daire_sahesi(0) == 0.0', false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('cc63f9fc-251a-44d1-8d45-6b8b0eac5735', '1e1a0b2b-fc99-47f2-8077-0e88d1a0fcb4', 'r = 1 → 6.28 və 3.14', '1', '6.28
3.14', NULL, false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercises (id, lesson_id, locale, title, instructions, programming_language, starter_code, hints, execution_mode, time_limit_ms, max_output_chars, status)
VALUES ('855a2b2b-0640-49d9-827c-fef751e7d212', 'd80d93f2-7ac2-4b11-8b37-e53b6b97a721', 'az', 'Fayla yaz və sətir sayını oxu', 'İstifadəçi əvvəl N (N ≥ 1), sonra N sətir mətn daxil edir. Onları `"qeydler.txt"` adlı fayla hər biri ayrı sətirdə (`\n` ilə) yaz. Sonra `"qeydler.txt"` faylını `"r"` rejimində açıb içindəki boş olmayan sətirlərin sayını və ilk sətri çap et.', 'python', 'n = int(input())
# 1) "qeydler.txt" faylına yaz
# 2) "qeydler.txt" faylından oxu
', '["Yazarkən `f.write(input() + \"\\n\")` istifadə et.","Oxuyarkən `for s in f:` ilə gəzib `s.strip()` et."]'::jsonb, 'pyodide_worker', 4000, 10000, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_solutions (exercise_id, solution_code) VALUES ('855a2b2b-0640-49d9-827c-fef751e7d212', 'n = int(input())
with open("qeydler.txt", "w", encoding="utf-8") as f:
    for i in range(n):
        f.write(input() + "\n")

setirler = []
with open("qeydler.txt", "r", encoding="utf-8") as f:
    for s in f:
        setirler.append(s.strip())
print(len(setirler))
print(setirler[0])') ON CONFLICT (exercise_id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('2fdadaf3-f021-4fc8-8a1c-268c617d94b8', '855a2b2b-0640-49d9-827c-fef751e7d212', '2 sətir: Salam / Kodera', '2
Salam
Kodera', '2
Salam', NULL, false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('d6a29674-edcd-4174-8119-0998b7979c7a', '855a2b2b-0640-49d9-827c-fef751e7d212', '3 sətir: A / B / C', '3
A
B
C', '3
A', NULL, false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercises (id, lesson_id, locale, title, instructions, programming_language, starter_code, hints, execution_mode, time_limit_ms, max_output_chars, status)
VALUES ('88c947a6-49e1-4783-8780-e4a804aabf0a', 'd80d93f2-7ac2-4b11-8b37-e53b6b97a721', 'az', 'Xərclər faylından ümumi məbləği hesabla', 'Əvvəl N, sonra N sətirdə `<kateqoriya> <məbləğ>` (məsələn `Yemək 15`) verilir. Əvvəlcə bu sətirləri `"xercler.txt"` faylına yaz. Sonra `"xercler.txt"` faylını oxuyaraq bütün məbləğlərin cəmini hesablayıb çap et.', 'python', 'n = int(input())
# "xercler.txt" faylına yaz, sonra faylı oxuyub məbləğlərin cəmini çap et
', '["Oxuma dövründə `h = setir.strip().split()` və `cem = cem + int(h[1])` yaz."]'::jsonb, 'pyodide_worker', 4000, 10000, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_solutions (exercise_id, solution_code) VALUES ('88c947a6-49e1-4783-8780-e4a804aabf0a', 'n = int(input())
with open("xercler.txt", "w", encoding="utf-8") as f:
    for i in range(n):
        f.write(input() + "\n")

cem = 0
with open("xercler.txt", "r", encoding="utf-8") as f:
    for setir in f:
        h = setir.strip().split()
        cem = cem + int(h[1])
print(cem)') ON CONFLICT (exercise_id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('e7939091-cb76-414f-898a-efdf0a21f177', '88c947a6-49e1-4783-8780-e4a804aabf0a', 'Yemək 15 + Yol 5 → 20', '2
Yemək 15
Yol 5', '20', NULL, false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('39fb045d-cd37-45de-8bf7-78b6d82e0afe', '88c947a6-49e1-4783-8780-e4a804aabf0a', '3 xərc: 10, 20, 30 → 60', '3
A 10
B 20
C 30', '60', NULL, false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercises (id, lesson_id, locale, title, instructions, programming_language, starter_code, hints, execution_mode, time_limit_ms, max_output_chars, status)
VALUES ('dee686a4-6b3c-443a-8bfa-d602454caa6c', '836541dc-2af9-405c-8cce-a08056293b66', 'az', 'Təhlükəsiz tam ədəd oxuyucu', 'İstifadəçi bir sətir daxil edir. `try / except ValueError:` istifadə edərək onu `int()`-ə çevir: uğurlu olarsa ədədin kvadratını (`x * x`), xəta baş verərsə `Ədəd deyil` çap et.', 'python', 's = input()
# try / except ValueError ilə yoxla
', '["`try:` içində `x = int(s)` və `print(x * x)` yaz.","`except ValueError:` içində `print(\"Ədəd deyil\")` yaz."]'::jsonb, 'pyodide_worker', 4000, 10000, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_solutions (exercise_id, solution_code) VALUES ('dee686a4-6b3c-443a-8bfa-d602454caa6c', 's = input()
try:
    x = int(s)
    print(x * x)
except ValueError:
    print("Ədəd deyil")') ON CONFLICT (exercise_id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('c007560b-52ae-4c2e-88a2-6bb36f6a8ee0', 'dee686a4-6b3c-443a-8bfa-d602454caa6c', '7 → 49', '7', '49', NULL, false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('05419011-b643-4c1e-84a4-9edf94e5afa8', 'dee686a4-6b3c-443a-8bfa-d602454caa6c', 'salam → Ədəd deyil', 'salam', 'Ədəd deyil', NULL, false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('1ebe1f0f-f74a-41a6-8083-5c653a880249', 'dee686a4-6b3c-443a-8bfa-d602454caa6c', '-4 → 16', '-4', '16', NULL, true, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercises (id, lesson_id, locale, title, instructions, programming_language, starter_code, hints, execution_mode, time_limit_ms, max_output_chars, status)
VALUES ('ac17849a-1f9d-4afa-8eae-688f33e3701f', '836541dc-2af9-405c-8cce-a08056293b66', 'az', 'Qarışıq siyahıdan yalnız yararlı ədədləri topla (Modul 7 Layihəsi)', 'Real fayllarda bəzən rəqəmlərin arasına xətalı mətnlər qarışır (məsələn `10 xəta 25 yox 5`). İstifadəçi tək sətirdə boşluqla ayrılmış sözlər daxil edir. Hər sözü `try / except ValueError:` ilə tam ədədə çevirməyə çalış: çevrilənlərin cəmini və neçə xətalı söz ötürüldüyünü `Cəm: <cəm>, Xətalı: <say>` formatında çap et.', 'python', 'hisseler = input().split()
cem = 0
xetali = 0
# Hər hissəni try/except ilə yoxla
', '["`for h in hisseler:` dövrünün İÇİNDƏ `try / except ValueError:` qur."]'::jsonb, 'pyodide_worker', 4000, 10000, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_solutions (exercise_id, solution_code) VALUES ('ac17849a-1f9d-4afa-8eae-688f33e3701f', 'hisseler = input().split()
cem = 0
xetali = 0
for h in hisseler:
    try:
        cem = cem + int(h)
    except ValueError:
        xetali = xetali + 1
print(f"Cəm: {cem}, Xətalı: {xetali}")') ON CONFLICT (exercise_id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('2907f421-1705-424d-8e83-6ede71d83f7a', 'ac17849a-1f9d-4afa-8eae-688f33e3701f', '10 xəta 25 yox 5 → Cəm: 40, Xətalı: 2', '10 xəta 25 yox 5', 'Cəm: 40, Xətalı: 2', NULL, false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('d372e94f-09be-4cdd-83a7-50ef249d3541', 'ac17849a-1f9d-4afa-8eae-688f33e3701f', 'Hamısı ədəd: 1 2 3 → Cəm: 6, Xətalı: 0', '1 2 3', 'Cəm: 6, Xətalı: 0', NULL, false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('e8dead32-3260-4bb7-8e3e-6b30b0d9b55b', 'ac17849a-1f9d-4afa-8eae-688f33e3701f', 'Hamısı mətn: a b → Cəm: 0, Xətalı: 2', 'a b', 'Cəm: 0, Xətalı: 2', NULL, true, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercises (id, lesson_id, locale, title, instructions, programming_language, starter_code, hints, execution_mode, time_limit_ms, max_output_chars, status)
VALUES ('5835ae91-0ea2-4068-8089-e1f5f0c1f2fb', 'cc7ef8e3-7799-4b19-863e-bc37351d1ed7', 'az', 'Xətti axtarış: hədəfin ilk indeksini tap', '`xetti_axtar(siyahi, hedef)` funksiyası yaz: siyahını 0-cı indeksdən gəzsin, `hedef`-ə bərabər olan İLK elementin indeksini `return` etsin, tapılmasa `-1` qaytarsın. 1-ci sətirdə boşluqla ayrılmış tam ədədləri, 2-ci sətirdə `hedef`-i oxu və nəticəni çap et.', 'python', 'def xetti_axtar(siyahi, hedef):
    # for i in range(len(siyahi)): ilə axtar
', '["`for i in range(len(siyahi)):` daxilində `if siyahi[i] == hedef: return i` yaz.","`return -1` mütləq dövrdən SONRA olmalıdır!"]'::jsonb, 'pyodide_worker', 4000, 10000, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_solutions (exercise_id, solution_code) VALUES ('5835ae91-0ea2-4068-8089-e1f5f0c1f2fb', 'def xetti_axtar(siyahi, hedef):
    for i in range(len(siyahi)):
        if siyahi[i] == hedef:
            return i
    return -1

a = [int(h) for h in input().split()]
hedef = int(input())
print(xetti_axtar(a, hedef))') ON CONFLICT (exercise_id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('41106089-d88d-4b8c-834a-223ef12948db', '5835ae91-0ea2-4068-8089-e1f5f0c1f2fb', '10 50 30 50 / 50 → 1', '10 50 30 50
50', '1', 'assert xetti_axtar([4, 8, 15], 15) == 2 and xetti_axtar([4, 8], 99) == -1', false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('da21e942-eb00-4406-8a5f-8e10967ac33d', '5835ae91-0ea2-4068-8089-e1f5f0c1f2fb', 'Tapılmır → -1', '1 2 3
9', '-1', NULL, false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercises (id, lesson_id, locale, title, instructions, programming_language, starter_code, hints, execution_mode, time_limit_ms, max_output_chars, status)
VALUES ('a83e7981-d6ce-4aa6-8aae-d1ed67e57d33', 'cc7ef8e3-7799-4b19-863e-bc37351d1ed7', 'az', 'İkilik axtarışda neçə yoxlama addımı atıldı?', 'Artan sıra ilə düzülmüş tam ədədlər siyahısı (1-ci sətir) və `hedef` (2-ci sətir) verilir. İkilik axtarışla `hedef`-i axtar və `<indeks> <addım_sayı>` formatında çap et (tapılmasa indeks `-1` olsun, amma yenə də neçə orta-yoxlama addımı atıldığını göstər).', 'python', 'a = [int(h) for h in input().split()]
hedef = int(input())
# sol, sag, addim ilə ikilik axtarış yaz
', '["`orta = (sol + sag) // 2` hər təkrarda hesablanır.","`a[orta] < hedef` olduqda `sol = orta + 1`, əks halda `sag = orta - 1`."]'::jsonb, 'pyodide_worker', 4000, 10000, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_solutions (exercise_id, solution_code) VALUES ('a83e7981-d6ce-4aa6-8aae-d1ed67e57d33', 'a = [int(h) for h in input().split()]
hedef = int(input())
sol = 0
sag = len(a) - 1
addim = 0
tapilan = -1
while sol <= sag:
    addim = addim + 1
    orta = (sol + sag) // 2
    if a[orta] == hedef:
        tapilan = orta
        break
    elif a[orta] < hedef:
        sol = orta + 1
    else:
        sag = orta - 1
print(tapilan, addim)') ON CONFLICT (exercise_id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('c82d3100-b3b0-41f3-818e-f852dbccc572', 'a83e7981-d6ce-4aa6-8aae-d1ed67e57d33', '10 20 30 40 50 / 30 → indeks 2, 1 addım', '10 20 30 40 50
30', '2 1', NULL, false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('d43e4dcb-1ff2-48bd-866b-8d411e652f58', 'a83e7981-d6ce-4aa6-8aae-d1ed67e57d33', '10 20 30 40 50 / 50 → indeks 4, 3 addım', '10 20 30 40 50
50', '4 3', NULL, false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('40a166c8-7337-43d1-803d-46f05a45100b', 'a83e7981-d6ce-4aa6-8aae-d1ed67e57d33', 'Tapılmır: 10 20 30 / 25 → -1 2', '10 20 30
25', '-1 2', NULL, true, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercises (id, lesson_id, locale, title, instructions, programming_language, starter_code, hints, execution_mode, time_limit_ms, max_output_chars, status)
VALUES ('2e3fc4ba-09d0-47c4-8788-4de9f9a8c7c5', 'af185990-e820-4be7-8bcd-d027d6f01b3a', 'az', 'Duzbucaqli sinfi (sahe və perimetr metodları)', '`Duzbucaqli` adlı sinif yarat:
- `__init__(self, en, uzunluq)` konstruktorunda `self.en` və `self.uzunluq` atributlarını saxla;
- `sahe(self)` metodu `self.en * self.uzunluq` qaytarsın;
- `perimetr(self)` metodu `2 * (self.en + self.uzunluq)` qaytarsın.
İstifadəçidən iki tam ədəd oxu, obyekti yarat və bir sətirdə `<sahə> <perimetr>` çap et.', 'python', 'class Duzbucaqli:
    # __init__, sahe və perimetr metodlarını yaz
', '["Hər üç metodun ilk parametri `self` olmalıdır.","Metodların içində `self.en` və `self.uzunluq` istifadə et."]'::jsonb, 'pyodide_worker', 4000, 10000, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_solutions (exercise_id, solution_code) VALUES ('2e3fc4ba-09d0-47c4-8788-4de9f9a8c7c5', 'class Duzbucaqli:
    def __init__(self, en, uzunluq):
        self.en = en
        self.uzunluq = uzunluq

    def sahe(self):
        return self.en * self.uzunluq

    def perimetr(self):
        return 2 * (self.en + self.uzunluq)

a = int(input())
b = int(input())
d = Duzbucaqli(a, b)
print(d.sahe(), d.perimetr())') ON CONFLICT (exercise_id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('941a649f-b81a-4446-8dfa-a3ba27d8c838', '2e3fc4ba-09d0-47c4-8788-4de9f9a8c7c5', '4 və 5 → 20 18', '4
5', '20 18', 'r = Duzbucaqli(3, 7); assert r.sahe() == 21 and r.perimetr() == 20', false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('ce84839a-4668-4fb8-876f-0732b5e08fac', '2e3fc4ba-09d0-47c4-8788-4de9f9a8c7c5', '10 və 2 → 20 24', '10
2', '20 24', NULL, false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercises (id, lesson_id, locale, title, instructions, programming_language, starter_code, hints, execution_mode, time_limit_ms, max_output_chars, status)
VALUES ('7419012c-b9ee-4db0-8ed2-6611f499c639', 'af185990-e820-4be7-8bcd-d027d6f01b3a', 'az', 'Sayğac (Counter) sinfi', '`Saygac` sinfi yarat:
- `__init__(self, baslangic=0)` konstruktoru `self.deyer = baslangic` təyin etsin;
- `artir(self)` metodu `self.deyer`-i 1 artırsın;
- `sifirla(self)` metodu `self.deyer = 0` etsin.
İstifadəçidən N tam ədədi oxu, `s = Saygac()` yarat, N dəfə `s.artir()` çağır və `s.deyer`-i çap et.', 'python', 'class Saygac:
    # __init__, artir, sifirla yaz
', '["`self.deyer = self.deyer + 1` ilə atributu yenilə."]'::jsonb, 'pyodide_worker', 4000, 10000, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_solutions (exercise_id, solution_code) VALUES ('7419012c-b9ee-4db0-8ed2-6611f499c639', 'class Saygac:
    def __init__(self, baslangic=0):
        self.deyer = baslangic

    def artir(self):
        self.deyer = self.deyer + 1

    def sifirla(self):
        self.deyer = 0

n = int(input())
s = Saygac()
for i in range(n):
    s.artir()
print(s.deyer)') ON CONFLICT (exercise_id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('30986a25-f2ba-4c60-858a-f61afdf4f8bb', '7419012c-b9ee-4db0-8ed2-6611f499c639', 'N = 5 → 5', '5', '5', 'c = Saygac(10); c.artir(); assert c.deyer == 11; c.sifirla(); assert c.deyer == 0', false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('4b7c5fb3-4139-431f-84d1-b7fff8413f3a', '7419012c-b9ee-4db0-8ed2-6611f499c639', 'N = 0 → 0', '0', '0', NULL, false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercises (id, lesson_id, locale, title, instructions, programming_language, starter_code, hints, execution_mode, time_limit_ms, max_output_chars, status)
VALUES ('beae3948-5d19-401c-8c7d-77793c84f5e5', 'f152ea55-eb86-41e8-810e-186b49715853', 'az', 'Modul 8 Layihəsi: BankHesabi sinfi və əməliyyatlar', '`BankHesabi` sinfi yarat:
- `__init__(self, sahib, balans=0)` → `self.sahib` və `self._balans` saxlasın;
- `yatir(self, m)` → yalnız `m > 0` olduqda balansı artırsın;
- `cek(self, m)` → yalnız `0 < m <= self._balans` olduqda balansı azaldıb `True` qaytarsın, əks halda balansa toxunmayıb `False` qaytarsın;
- `balans(self)` → `self._balans` qaytarsın.

1-ci sətirdə `<sahib> <başlanğıc_balans>`, 2-ci sətirdə əməliyyat sayı N, sonra N sətirdə `yatir <m>` və ya `cek <m>` verilir. Sonda `<sahib>: <yekun_balans>` çap et.', 'python', 'class BankHesabi:
    # __init__, yatir, cek, balans metodlarını yaz
', '["`cek` metodunda `if 0 < m <= self._balans:` şərtini yoxla."]'::jsonb, 'pyodide_worker', 4000, 10000, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_solutions (exercise_id, solution_code) VALUES ('beae3948-5d19-401c-8c7d-77793c84f5e5', 'class BankHesabi:
    def __init__(self, sahib, balans=0):
        self.sahib = sahib
        self._balans = balans

    def yatir(self, m):
        if m > 0:
            self._balans = self._balans + m

    def cek(self, m):
        if 0 < m <= self._balans:
            self._balans = self._balans - m
            return True
        return False

    def balans(self):
        return self._balans

ilk = input().split()
hesab = BankHesabi(ilk[0], int(ilk[1]))
n = int(input())
for i in range(n):
    emr, m = input().split()
    if emr == "yatir":
        hesab.yatir(int(m))
    elif emr == "cek":
        hesab.cek(int(m))
print(f"{hesab.sahib}: {hesab.balans()}")') ON CONFLICT (exercise_id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('4f9c572a-eec4-4a9b-82c7-f29ba0453a35', 'beae3948-5d19-401c-8c7d-77793c84f5e5', 'Aysel 100 → yatir 50, cek 200 (rədd), cek 30 → Aysel: 120', 'Aysel 100
3
yatir 50
cek 200
cek 30', 'Aysel: 120', 'b = BankHesabi("T", 50); assert b.cek(60) is False and b.balans() == 50 and b.cek(20) is True and b.balans() == 30', false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('4032edbe-7cbe-4012-855d-04885d652b12', 'beae3948-5d19-401c-8c7d-77793c84f5e5', 'Murad 0 → yatir 40 → Murad: 40', 'Murad 0
1
yatir 40', 'Murad: 40', NULL, false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercises (id, lesson_id, locale, title, instructions, programming_language, starter_code, hints, execution_mode, time_limit_ms, max_output_chars, status)
VALUES ('a986c888-48b2-4c40-8796-79f99ff80140', 'f152ea55-eb86-41e8-810e-186b49715853', 'az', 'İrsiyyət və Polimorfizm: İşçi və Menecer maaşı', '`Isci` sinfi yarat: `__init__(self, ad, maas)` və `gelir(self)` (`self.maas` qaytarır). Ondan miras alan `Menecer(Isci)` sinfi yarat: `__init__(self, ad, maas, bonus)` içində `super().__init__(ad, maas)` çağırsın və `gelir(self)` metodunu `self.maas + self.bonus` qaytaracaq şəkildə yenidən təyin etsin. İstifadəçidən `<ad> <maas> <bonus>` oxu, `Menecer` obyekti yaradıb `m.gelir()` dəyərini çap et.', 'python', 'class Isci:
    pass

class Menecer(Isci):
    pass
', '["`Menecer.__init__` içində `super().__init__(ad, maas)` çağır."]'::jsonb, 'pyodide_worker', 4000, 10000, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_solutions (exercise_id, solution_code) VALUES ('a986c888-48b2-4c40-8796-79f99ff80140', 'class Isci:
    def __init__(self, ad, maas):
        self.ad = ad
        self.maas = maas

    def gelir(self):
        return self.maas

class Menecer(Isci):
    def __init__(self, ad, maas, bonus):
        super().__init__(ad, maas)
        self.bonus = bonus

    def gelir(self):
        return self.maas + self.bonus

h = input().split()
m = Menecer(h[0], int(h[1]), int(h[2]))
print(m.gelir())') ON CONFLICT (exercise_id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('beac1f67-6e03-40b2-8eb8-b191c3bdf5b9', 'a986c888-48b2-4c40-8796-79f99ff80140', 'Aysel 1500 400 → 1900', 'Aysel 1500 400', '1900', 'i = Isci("A", 1000); m = Menecer("B", 1000, 250); assert i.gelir() == 1000 and m.gelir() == 1250', false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('4d527377-2f63-494d-8b8e-598f97683317', 'a986c888-48b2-4c40-8796-79f99ff80140', 'Orxan 2000 0 → 2000', 'Orxan 2000 0', '2000', NULL, false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercises (id, lesson_id, locale, title, instructions, programming_language, starter_code, hints, execution_mode, time_limit_ms, max_output_chars, status)
VALUES ('73f5840e-024a-4ef4-8f4f-6d76ce5f1d5c', 'f004b955-e99f-4ba7-8d0c-1d2e4ba808dd', 'az', 'Tək ədədlərin kvadratları (List Comprehension)', 'İstifadəçi bir sətirdə boşluqla ayrılmış tam ədədlər daxil edir. Yalnız TƏK ədədlərin (`x % 2 != 0`) kvadratlarını (`x * x`) list comprehension ilə siyahıya yığ və `print(netice)` ilə çap et.', 'python', 'ededler = [int(h) for h in input().split()]
# [x * x for x in ededler if ...] yaz
', '["`netice = [x * x for x in ededler if x % 2 != 0]` yaz."]'::jsonb, 'pyodide_worker', 4000, 10000, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_solutions (exercise_id, solution_code) VALUES ('73f5840e-024a-4ef4-8f4f-6d76ce5f1d5c', 'ededler = [int(h) for h in input().split()]
netice = [x * x for x in ededler if x % 2 != 0]
print(netice)') ON CONFLICT (exercise_id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('88bb3a43-5ab4-4fcb-8563-25afc8a7a080', '73f5840e-024a-4ef4-8f4f-6d76ce5f1d5c', '1 2 3 4 5 → [1, 9, 25]', '1 2 3 4 5', '[1, 9, 25]', NULL, false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('11ae84c6-23d5-4538-8892-6a020fe63539', '73f5840e-024a-4ef4-8f4f-6d76ce5f1d5c', '2 4 6 → []', '2 4 6', '[]', NULL, false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercises (id, lesson_id, locale, title, instructions, programming_language, starter_code, hints, execution_mode, time_limit_ms, max_output_chars, status)
VALUES ('6beecc1f-2df8-4ba8-81cd-4488a1a32d84', 'f004b955-e99f-4ba7-8d0c-1d2e4ba808dd', 'az', 'İki siyahını zip() ilə birləşdir', '1-ci sətirdə tələbə adları, 2-ci sətirdə onların balları boşluqla ayrılaraq verilir. `enumerate(zip(adlar, ballar), start=1)` istifadə edərək hər tələbəni `<sıra>. <ad>: <bal>` formatında çap et.', 'python', 'adlar = input().split()
ballar = input().split()
# enumerate və zip ilə çap et
', '["`for sira, (ad, bal) in enumerate(zip(adlar, ballar), start=1):` yaz."]'::jsonb, 'pyodide_worker', 4000, 10000, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_solutions (exercise_id, solution_code) VALUES ('6beecc1f-2df8-4ba8-81cd-4488a1a32d84', 'adlar = input().split()
ballar = input().split()
for sira, (ad, bal) in enumerate(zip(adlar, ballar), start=1):
    print(f"{sira}. {ad}: {bal}")') ON CONFLICT (exercise_id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('12791202-d05a-4e6a-87a5-b8e876dcb88f', '6beecc1f-2df8-4ba8-81cd-4488a1a32d84', 'Aysel Murad / 95 88', 'Aysel Murad
95 88', '1. Aysel: 95
2. Murad: 88', NULL, false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('46dc4757-5694-408c-8505-216d605adb16', '6beecc1f-2df8-4ba8-81cd-4488a1a32d84', 'Ləman / 100', 'Ləman
100', '1. Ləman: 100', NULL, false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercises (id, lesson_id, locale, title, instructions, programming_language, starter_code, hints, execution_mode, time_limit_ms, max_output_chars, status)
VALUES ('6b46878b-dbfc-44a5-8a1f-e723c43f911b', '8f9724fb-4a5f-490e-8e91-e8e0200cda69', 'az', 'Layihə: İnteraktiv Kontakt Meneceri', 'Dərsdə təsvir olunan 5 əmri (`elave <ad> <nomre>`, `axtar <ad>`, `sil <ad>`, `hamisi`, `cixis`) icra edən Kontakt Meneceri proqramını yaz:
- `elave` → `Saxlanıldı: <ad>`
- `axtar` → varsa `<ad>: <nomre>`, yoxdursa `Tapılmadı: <ad>`
- `sil` → varsa silib `Silindi: <ad>`, yoxdursa `Tapılmadı: <ad>`
- `hamisi` → boşdursa `Kitabça boşdur`, əks halda `sorted(kontaktlar.items())` ilə hər kontakt üçün `<ad>: <nomre>`
- `cixis` → proqramı dayandır.', 'python', 'kontaktlar = {}
while True:
    h = input().split()
    emr = h[0]
    # elave, axtar, sil, hamisi, cixis əmrlərini emal et
', '["`h = input().split()` ilə `emr = h[0]` götür.","`hamisi` əmrində `for ad, nomre in sorted(kontaktlar.items()):` istifadə et."]'::jsonb, 'pyodide_worker', 4000, 10000, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_solutions (exercise_id, solution_code) VALUES ('6b46878b-dbfc-44a5-8a1f-e723c43f911b', 'kontaktlar = {}
while True:
    h = input().split()
    emr = h[0]
    if emr == "cixis":
        break
    elif emr == "elave":
        ad, nomre = h[1], h[2]
        kontaktlar[ad] = nomre
        print(f"Saxlanıldı: {ad}")
    elif emr == "axtar":
        ad = h[1]
        if ad in kontaktlar:
            print(f"{ad}: {kontaktlar[ad]}")
        else:
            print(f"Tapılmadı: {ad}")
    elif emr == "sil":
        ad = h[1]
        if ad in kontaktlar:
            kontaktlar.pop(ad)
            print(f"Silindi: {ad}")
        else:
            print(f"Tapılmadı: {ad}")
    elif emr == "hamisi":
        if len(kontaktlar) == 0:
            print("Kitabça boşdur")
        else:
            for ad, nomre in sorted(kontaktlar.items()):
                print(f"{ad}: {nomre}")') ON CONFLICT (exercise_id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('afda02ac-fb5a-426e-8389-a60149885d55', '6b46878b-dbfc-44a5-8a1f-e723c43f911b', 'Tam ssenari: əlavə, axtar, sil, hamisi', 'elave Murad 050111
elave Aysel 055222
axtar Aysel
axtar Orxan
hamisi
sil Murad
hamisi
cixis', 'Saxlanıldı: Murad
Saxlanıldı: Aysel
Aysel: 055222
Tapılmadı: Orxan
Aysel: 055222
Murad: 050111
Silindi: Murad
Aysel: 055222', NULL, false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('d8b128b1-4351-41f1-8e65-48d960bc3a3e', '6b46878b-dbfc-44a5-8a1f-e723c43f911b', 'Boş kitabça və olmayanı silmək', 'hamisi
sil Kimse
cixis', 'Kitabça boşdur
Tapılmadı: Kimse', NULL, false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercises (id, lesson_id, locale, title, instructions, programming_language, starter_code, hints, execution_mode, time_limit_ms, max_output_chars, status)
VALUES ('85f107b3-0167-455d-83be-44ed57322eaa', '72d3749e-1548-47eb-8db8-320acb242789', 'az', 'Yekun Buraxılış Layihəsi (Capstone): Kodera Akademiya Analitika Sistemi', 'Dərsdə təsvir olunan `Telebe` sinfini (`__init__`, `bal_elave_et`, `orta_bal`, `status`) və giriş emalını tam yaz.
- Giriş: 1-ci sətirdə N, sonra N sətirdə `<ad> <bal_mətni>`.
- Yararsız (ədəd olmayan və ya `0..100` aralığından kənar) balları ötür.
- Çıxış: hər tələbə üçün `<ad>: orta=<orta>, status=<status>`, ən sonda isə `Lider: <ad>`.', 'python', 'class Telebe:
    def __init__(self, ad):
        self.ad = ad
        self.ballar = []

    # bal_elave_et, orta_bal və status metodlarını tamamla

n = int(input())
telebeler = {}
# Qeydləri oxu, xətalıları süz və yekun hesabatı çap et
', '["Hər tələbənin siyahısını `__init__` daxilində `self.ballar = []` kimi yarat.","`try: bal = int(h[1]) except ValueError: continue` ilə ədəd olmayanları ötür."]'::jsonb, 'pyodide_worker', 4000, 10000, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_solutions (exercise_id, solution_code) VALUES ('85f107b3-0167-455d-83be-44ed57322eaa', 'class Telebe:
    def __init__(self, ad):
        self.ad = ad
        self.ballar = []

    def bal_elave_et(self, bal):
        if 0 <= bal <= 100:
            self.ballar.append(bal)

    def orta_bal(self):
        if len(self.ballar) == 0:
            return 0.0
        return round(sum(self.ballar) / len(self.ballar), 1)

    def status(self):
        o = self.orta_bal()
        if o >= 85:
            return "Əlaçı"
        if o >= 51:
            return "Keçdi"
        return "Kəsildi"

n = int(input())
telebeler = {}
for i in range(n):
    h = input().split()
    ad, b_metn = h[0], h[1]
    try:
        bal = int(b_metn)
    except ValueError:
        continue
    if 0 <= bal <= 100:
        if ad not in telebeler:
            telebeler[ad] = Telebe(ad)
        telebeler[ad].bal_elave_et(bal)

lider_ad = ""
lider_orta = -1.0
for t in telebeler.values():
    o = t.orta_bal()
    print(f"{t.ad}: orta={o}, status={t.status()}")
    if o > lider_orta:
        lider_orta = o
        lider_ad = t.ad
print(f"Lider: {lider_ad}")') ON CONFLICT (exercise_id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('3a3b41d4-b87e-4a22-854f-a1be7291acbb', '85f107b3-0167-455d-83be-44ed57322eaa', 'Tam ssenari (Əlaçı, Keçdi, Kəsildi + xətalı girişlərin süzülməsi)', '7
Aysel 90
Murad 60
Aysel xeta
Ləman 40
Aysel 100
Murad 150
Murad 70', 'Aysel: orta=95.0, status=Əlaçı
Murad: orta=65.0, status=Keçdi
Ləman: orta=40.0, status=Kəsildi
Lider: Aysel', 't = Telebe("Test"); t.bal_elave_et(85); assert t.orta_bal() == 85.0 and t.status() == "Əlaçı"', false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.exercise_test_cases (id, exercise_id, label, stdin_input, expected_stdout, assertion_code, is_hidden, sort_order)
VALUES ('2b789ba2-65af-4ff3-884f-95cbe7516023', '85f107b3-0167-455d-83be-44ed57322eaa', 'Sərhəd ballar (51 və 85)', '2
Orxan 51
Nigar 85', 'Orxan: orta=51.0, status=Keçdi
Nigar: orta=85.0, status=Əlaçı
Lider: Nigar', NULL, false, 2)
ON CONFLICT (id) DO NOTHING;

-- 5. Quizzes, Questions & Options
INSERT INTO public.quizzes (id, lesson_id, locale, title, description, passing_score_percent, max_attempts, status)
VALUES ('50000000-0000-4000-8000-000000000011', '30000000-0000-4000-8000-000000000001', 'az', '1.1 Anlayış Yoxlaması', 'Proqramlaşdırmanın təməl məntiqini necə qavradığınızı yoxlayın.', 70, NULL, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_questions (id, quiz_id, question_type, prompt, code_snippet, code_language, explanation, points, sort_order)
VALUES ('51000000-0000-4000-8000-000000000111', '50000000-0000-4000-8000-000000000011', 'single_choice', 'Proqramlaşdırmanı gündəlik həyatda ən yaxşı hansı anlayışa bənzətmək olar?', NULL, NULL, 'Proqram kompüterə addım-addım, dəqiq ardıcıllıqla yerinə yetirməsi üçün verilən təlimatlar siyahısıdır — eynilə yemək resepti kimi.', 1, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('52000000-0000-4000-8000-000000000111', '51000000-0000-4000-8000-000000000111', 'Addım-addım dəqiq yazılmış yemək reseptinə', true, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('52000000-0000-4000-8000-000000000112', '51000000-0000-4000-8000-000000000111', 'Kompüterin öz-özünə təxmin edib iş görməsinə', false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('52000000-0000-4000-8000-000000000113', '51000000-0000-4000-8000-000000000111', 'Yalnız yüksək riyaziyyat düsturlarını əzbərləməyə', false, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quizzes (id, lesson_id, locale, title, description, passing_score_percent, max_attempts, status)
VALUES ('50000000-0000-4000-8000-000000000001', '30000000-0000-4000-8000-000000000002', 'az', '1.2 print() Yoxlama Testi', 'İlk Python əmrinin sintaksisini yoxlayın.', 70, NULL, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_questions (id, quiz_id, question_type, prompt, code_snippet, code_language, explanation, points, sort_order)
VALUES ('51000000-0000-4000-8000-000000000001', '50000000-0000-4000-8000-000000000001', 'single_choice', 'Python-da ekrana "Salam" mətnini düzgün çıxaran kod hansıdır?', NULL, NULL, 'Python böyük/kiçik hərflərə həssasdır (kiçik hərflə print yazılır) və mətn mütləq dırnaq işarələri arasında olmalıdır.', 1, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('52000000-0000-4000-8000-000000000001', '51000000-0000-4000-8000-000000000001', 'print("Salam")', true, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('52000000-0000-4000-8000-000000000002', '51000000-0000-4000-8000-000000000001', 'Print(Salam)', false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('52000000-0000-4000-8000-000000000003', '51000000-0000-4000-8000-000000000001', 'print(Salam)', false, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quizzes (id, lesson_id, locale, title, description, passing_score_percent, max_attempts, status)
VALUES ('50000000-0000-4000-8000-000000000013', '30000000-0000-4000-8000-000000000003', 'az', '1.3 Dəyişənlər Yoxlama Testi', 'Dəyişən adlandırma və yeniləmə qaydalarını yoxlayın.', 70, NULL, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_questions (id, quiz_id, question_type, prompt, code_snippet, code_language, explanation, points, sort_order)
VALUES ('51000000-0000-4000-8000-000000000131', '50000000-0000-4000-8000-000000000013', 'single_choice', 'Aşağıdakı dəyişən adlarından hansı Python-da DÜZGÜNDÜR?', NULL, NULL, 'Dəyişən adı rəqəmlə başlaya və içində boşluq daşıya bilməz. Alt xətt (_) ilə sözləri ayırmaq ən düzgün Python üslubudur.', 1, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('52000000-0000-4000-8000-000000000131', '51000000-0000-4000-8000-000000000131', 'telebe_adi', true, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('52000000-0000-4000-8000-000000000132', '51000000-0000-4000-8000-000000000131', '1ci_telebe', false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('52000000-0000-4000-8000-000000000133', '51000000-0000-4000-8000-000000000131', 'telebe adi', false, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_questions (id, quiz_id, question_type, prompt, code_snippet, code_language, explanation, points, sort_order)
VALUES ('51000000-0000-4000-8000-000000000132', '50000000-0000-4000-8000-000000000013', 'single_choice', 'Bu kod ekrana nə çıxaracaq?', 'bal = 10
bal = 25
print(bal)', 'python', 'Eyni dəyişənə yeni dəyər yazdıqda köhnə dəyər silinir və yeni dəyər (25) yadda saxlanılır.', 1, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('52000000-0000-4000-8000-000000000134', '51000000-0000-4000-8000-000000000132', '25', true, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('52000000-0000-4000-8000-000000000135', '51000000-0000-4000-8000-000000000132', '10', false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('52000000-0000-4000-8000-000000000136', '51000000-0000-4000-8000-000000000132', '35', false, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quizzes (id, lesson_id, locale, title, description, passing_score_percent, max_attempts, status)
VALUES ('50000000-0000-4000-8000-000000000014', '30000000-0000-4000-8000-000000000004', 'az', '1.4 Modul 1 Yekun Testi', 'Məlumat növləri (str, int, float) arasındakı fərqi yoxlayın.', 70, NULL, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_questions (id, quiz_id, question_type, prompt, code_snippet, code_language, explanation, points, sort_order)
VALUES ('51000000-0000-4000-8000-000000000141', '50000000-0000-4000-8000-000000000014', 'single_choice', 'Aşağıdakı kodun çıxışı nə olacaq?', 'print("5" + "5")', 'python', '"5" dırnaq içində olduğu üçün rəqəm deyil, mətndir (str). İki mətni + ilə topladıqda Python onları yan-yana birləşdirir: "55".', 1, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('52000000-0000-4000-8000-000000000141', '51000000-0000-4000-8000-000000000141', '55', true, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('52000000-0000-4000-8000-000000000142', '51000000-0000-4000-8000-000000000141', '10', false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('52000000-0000-4000-8000-000000000143', '51000000-0000-4000-8000-000000000141', 'Xəta verər', false, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_questions (id, quiz_id, question_type, prompt, code_snippet, code_language, explanation, points, sort_order)
VALUES ('51000000-0000-4000-8000-000000000142', '50000000-0000-4000-8000-000000000014', 'single_choice', 'qiymet = 4.99 dəyişəninin məlumat növü hansıdır?', NULL, NULL, 'Onluq nöqtəsi olan ədədlər Python-da float (kəsr ədəd) adlanır.', 1, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('52000000-0000-4000-8000-000000000144', '51000000-0000-4000-8000-000000000142', 'float (kəsr ədəd)', true, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('52000000-0000-4000-8000-000000000145', '51000000-0000-4000-8000-000000000142', 'int (tam ədəd)', false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('52000000-0000-4000-8000-000000000146', '51000000-0000-4000-8000-000000000142', 'str (mətn)', false, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quizzes (id, lesson_id, locale, title, description, passing_score_percent, max_attempts, status)
VALUES ('50000000-0000-4000-8000-000000000021', '30000000-0000-4000-8000-000000000005', 'az', '2.1 input() Yoxlama Testi', 'input() funksiyasının qaytardığı dəyər haqqında əsas qayda.', 70, NULL, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_questions (id, quiz_id, question_type, prompt, code_snippet, code_language, explanation, points, sort_order)
VALUES ('51000000-0000-4000-8000-000000000211', '50000000-0000-4000-8000-000000000021', 'single_choice', 'İstifadəçi input() sorğusuna 25 yazdıqda Python onu hansı növdə saxlayır?', 'cavab = input("Yaşınız: ")', 'python', 'İstifadəçi rəqəm yazsa belə, input() funksiyası HƏMİŞƏ mətn (str) qaytarır. Hesablama etmək üçün onu int() və ya float() ilə çevirməliyik.', 1, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('52000000-0000-4000-8000-000000000211', '51000000-0000-4000-8000-000000000211', 'str (mətn) — "25"', true, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('52000000-0000-4000-8000-000000000212', '51000000-0000-4000-8000-000000000211', 'int (tam ədəd) — 25', false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quizzes (id, lesson_id, locale, title, description, passing_score_percent, max_attempts, status)
VALUES ('50000000-0000-4000-8000-000000000022', '30000000-0000-4000-8000-000000000006', 'az', '2.2 Riyazi Əməliyyatlar Testi', 'Çevirmə və bölmə operatorlarını yoxlayın.', 70, NULL, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_questions (id, quiz_id, question_type, prompt, code_snippet, code_language, explanation, points, sort_order)
VALUES ('51000000-0000-4000-8000-000000000221', '50000000-0000-4000-8000-000000000022', 'single_choice', 'int("12") + int("8") ifadəsinin nəticəsi nədir?', NULL, NULL, 'int() hər iki mətni tam ədədə çevirir (12 və 8), toplama isə 20 verir.', 1, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('52000000-0000-4000-8000-000000000221', '51000000-0000-4000-8000-000000000221', '20', true, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('52000000-0000-4000-8000-000000000222', '51000000-0000-4000-8000-000000000221', '128', false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quizzes (id, lesson_id, locale, title, description, passing_score_percent, max_attempts, status)
VALUES ('50000000-0000-4000-8000-000000000023', '30000000-0000-4000-8000-000000000007', 'az', '2.3 if / else Şərtlər Testi', 'Müqayisə operatorları və şərt məntiqini yoxlayın.', 70, NULL, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_questions (id, quiz_id, question_type, prompt, code_snippet, code_language, explanation, points, sort_order)
VALUES ('51000000-0000-4000-8000-000000000231', '50000000-0000-4000-8000-000000000023', 'single_choice', 'İki dəyərin bərabər olub-olmadığını yoxlamaq üçün if şərtində hansı işarə yazılır?', NULL, NULL, 'Tək = mənimsətmə üçündür (x = 5), qoşa == isə müqayisə üçündür (if x == 5:).', 1, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('52000000-0000-4000-8000-000000000231', '51000000-0000-4000-8000-000000000231', '== (qoşa bərabər)', true, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('52000000-0000-4000-8000-000000000232', '51000000-0000-4000-8000-000000000231', '= (tək bərabər)', false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quizzes (id, lesson_id, locale, title, description, passing_score_percent, max_attempts, status)
VALUES ('50000000-0000-4000-8000-000000000024', '30000000-0000-4000-8000-000000000008', 'az', '2.4 Modul 2 Yekun Yoxlama Testi', 'İlk iki modulun ümumi yekun bilik yoxlaması.', 70, NULL, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_questions (id, quiz_id, question_type, prompt, code_snippet, code_language, explanation, points, sort_order)
VALUES ('51000000-0000-4000-8000-000000000241', '50000000-0000-4000-8000-000000000024', 'single_choice', 'Aşağıdakı kodda yas = 12 olduqda ekrana nə çıxar?', 'yas = 12
if yas < 12:
    print("Uşaq")
elif yas < 65:
    print("Standart")
else:
    print("Güzəştli")', 'python', '12 < 12 şərti yanlışdır, buna görə Python növbəti elif (12 < 65) şərtinə keçir. O doğru olduğu üçün "Standart" çap olunur.', 1, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('52000000-0000-4000-8000-000000000241', '51000000-0000-4000-8000-000000000241', 'Standart', true, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('52000000-0000-4000-8000-000000000242', '51000000-0000-4000-8000-000000000241', 'Uşaq', false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('52000000-0000-4000-8000-000000000243', '51000000-0000-4000-8000-000000000241', 'Güzəştli', false, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quizzes (id, lesson_id, locale, title, description, passing_score_percent, max_attempts, status)
VALUES ('01d5895d-e1a3-45df-872d-bdeebc8921d4', '7c1394dc-7b6f-4279-83d0-20c92fb3c986', 'az', '3.1 Bilik yoxlaması: mətnlər', 'İndeks, dilimləmə və metodların nəticəsini proqnozlaşdırın.', 70, NULL, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_questions (id, quiz_id, question_type, prompt, code_snippet, code_language, explanation, points, sort_order)
VALUES ('ca61a620-d806-4209-8e01-7d1bb3fc6f8d', '01d5895d-e1a3-45df-872d-bdeebc8921d4', 'single_choice', 'Bu kod ekrana nə çıxarır?', 'print("Python"[1])', 'python', '`"Python"[0]` `P`-dir, `[1]` isə ikinci simvoldur: `y`. Saymaq 0-dan başlayır.', 1, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('7ea8b975-39c0-4c18-8664-a851987d9a35', 'ca61a620-d806-4209-8e01-7d1bb3fc6f8d', 'P', false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('eb69e9a5-c6d5-4b7a-86e4-9dc6c1c5fd65', 'ca61a620-d806-4209-8e01-7d1bb3fc6f8d', 'y', true, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('b9b6e9fe-9d2c-4e41-821d-c6211df0c2a8', 'ca61a620-d806-4209-8e01-7d1bb3fc6f8d', 'h', false, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_questions (id, quiz_id, question_type, prompt, code_snippet, code_language, explanation, points, sort_order)
VALUES ('c2230b96-a0ab-4275-836f-0892f746f9f0', '01d5895d-e1a3-45df-872d-bdeebc8921d4', 'single_choice', 'Bu kod ekrana nə çıxarır?', 'print("Kodera"[1:4])', 'python', '`[1:4]` 1, 2 və 3 indeksli simvolları götürür (4 daxil deyil): `o`, `d`, `e`.', 1, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('43b7bc1c-992a-4861-8f02-75cb860742b5', 'c2230b96-a0ab-4275-836f-0892f746f9f0', 'ode', true, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('5b15494d-4924-4607-8cc6-d62d58354685', 'c2230b96-a0ab-4275-836f-0892f746f9f0', 'Kod', false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('0f62e1e5-44e3-4175-8b9e-9cef2d388f4f', 'c2230b96-a0ab-4275-836f-0892f746f9f0', 'oder', false, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_questions (id, quiz_id, question_type, prompt, code_snippet, code_language, explanation, points, sort_order)
VALUES ('d5e23db3-5b4f-4648-89b0-448e506364c8', '01d5895d-e1a3-45df-872d-bdeebc8921d4', 'single_choice', 'Bu kod ekrana nə çıxarır?', 'ad = "  Aysel  "
ad.strip()
print(len(ad))', 'python', '`strip()` nəticəsi `ad` dəyişəninə yazılmayıb, ona görə `ad` dəyişməyib. `"  Aysel  "` mətnində 5 hərf + 4 boşluq = 9 simvol var.', 1, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('e2202ac4-5b07-430f-8e9e-72f076f5e921', 'd5e23db3-5b4f-4648-89b0-448e506364c8', '5', false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('76e0268c-90ad-4f63-86fb-a373fa364b85', 'd5e23db3-5b4f-4648-89b0-448e506364c8', 'Aysel', false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('e3c1e502-a2a2-477e-83a7-9939e3735465', 'd5e23db3-5b4f-4648-89b0-448e506364c8', '9', true, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quizzes (id, lesson_id, locale, title, description, passing_score_percent, max_attempts, status)
VALUES ('e2e1dd69-d5f8-4793-89d8-ba05c9844984', '00b379dd-9c3a-4f8b-81e4-ab6bc77b18f7', 'az', '3.2 Bilik yoxlaması: məntiq', 'Məntiqi ifadələrin nəticəsini proqnozlaşdırın.', 70, NULL, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_questions (id, quiz_id, question_type, prompt, code_snippet, code_language, explanation, points, sort_order)
VALUES ('0478df6a-8b35-403e-81a6-c89b83bc40ff', 'e2e1dd69-d5f8-4793-89d8-ba05c9844984', 'single_choice', 'Bu kod ekrana nə çıxarır?', 'print(not True or True)', 'python', '`not` əvvəl hesablanır: `not True` → `False`. Sonra `False or True` → `True`.', 1, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('f1840a8c-577f-41f9-877f-ee5fcd5a6009', '0478df6a-8b35-403e-81a6-c89b83bc40ff', 'True', true, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('b9beb87c-1504-47ef-8f93-0d9369b68be3', '0478df6a-8b35-403e-81a6-c89b83bc40ff', 'False', false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('469c04a4-43e0-484f-8bcc-407a647eb1fb', '0478df6a-8b35-403e-81a6-c89b83bc40ff', 'Xəta verir', false, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_questions (id, quiz_id, question_type, prompt, code_snippet, code_language, explanation, points, sort_order)
VALUES ('dfd1a1b3-97f9-4d29-8faf-a895d1fcb41a', 'e2e1dd69-d5f8-4793-89d8-ba05c9844984', 'single_choice', 'Bu kod ekrana nə çıxarır?', 'print(5 > 3 and 2 > 4)', 'python', '`and` yalnız hər iki tərəf doğru olduqda `True` verir. `2 > 4` yalandır, ona görə nəticə `False`-dur.', 1, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('39a98d0d-4c53-4ceb-8500-b7a009b493f6', 'dfd1a1b3-97f9-4d29-8faf-a895d1fcb41a', 'True', false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('dc8686cd-f111-4d4a-8fb7-88238cd88615', 'dfd1a1b3-97f9-4d29-8faf-a895d1fcb41a', 'Xəta verir', false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('fd3d90f3-ebfe-4fd5-89fa-6bac702f81a0', 'dfd1a1b3-97f9-4d29-8faf-a895d1fcb41a', 'False', true, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_questions (id, quiz_id, question_type, prompt, code_snippet, code_language, explanation, points, sort_order)
VALUES ('000efc4c-09e8-40fc-8057-0819dcbd1918', 'e2e1dd69-d5f8-4793-89d8-ba05c9844984', 'single_choice', 'Bu kod ekrana nə çıxarır?', 'print(10 == "10")', 'python', '`10` ədəddir, `"10"` mətndir. Python fərqli növləri bərabər saymır, xəta da vermir — sadəcə `False` qaytarır.', 1, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('c6ed1c78-5a5e-4da9-8b55-474851c6626e', '000efc4c-09e8-40fc-8057-0819dcbd1918', 'True', false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('b195056c-185a-4b3f-8896-1eb623ce3ca4', '000efc4c-09e8-40fc-8057-0819dcbd1918', 'False', true, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('8698cce9-f031-43ed-8201-457ddd516511', '000efc4c-09e8-40fc-8057-0819dcbd1918', 'Xəta verir', false, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quizzes (id, lesson_id, locale, title, description, passing_score_percent, max_attempts, status)
VALUES ('d0a8d077-89a2-44c5-89af-8e9c66540e0c', 'f0deb767-b5f8-4df6-8c2e-89a0cb9ca019', 'az', '3.3 Bilik yoxlaması: daxili şərtlər', 'Daxili şərtlərin və şərt zəncirinin nəticəsini izləyin.', 70, NULL, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_questions (id, quiz_id, question_type, prompt, code_snippet, code_language, explanation, points, sort_order)
VALUES ('0722420c-4420-4a00-8cd1-0b76c143e442', 'd0a8d077-89a2-44c5-89af-8e9c66540e0c', 'single_choice', 'Bu kod ekrana nə çıxarır?', 'yas = 20
bilet_var = False
if yas >= 18:
    if bilet_var:
        print("Daxil ola bilərsiniz")
    else:
        print("Bilet alın")', 'python', 'Xarici şərt (`yas >= 18`) doğrudur, daxili şərt isə (`bilet_var`) yalandır. Daxili `else` işləyir.', 1, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('ec889e33-8463-40b5-84b7-3fe053b1535b', '0722420c-4420-4a00-8cd1-0b76c143e442', 'Bilet alın', true, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('1d529ec3-0c7c-4076-87d9-e2cfd3603fd1', '0722420c-4420-4a00-8cd1-0b76c143e442', 'Daxil ola bilərsiniz', false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('50908296-5dc6-4acf-8100-e0fe276a0d24', '0722420c-4420-4a00-8cd1-0b76c143e442', 'Heç nə çıxarmır', false, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_questions (id, quiz_id, question_type, prompt, code_snippet, code_language, explanation, points, sort_order)
VALUES ('0a6198a8-0a11-4a1e-83dc-542724403e67', 'd0a8d077-89a2-44c5-89af-8e9c66540e0c', 'single_choice', 'Bu kod ekrana nə çıxarır?', 'bal = 85
if bal >= 90:
    print("A")
elif bal >= 80:
    print("B")', 'python', '`bal = 85` olduğu üçün `85 >= 90` yalandır, ona görə `A` çap olunmur. `elif bal >= 80` doğrudur, `B` çap olunur. `elif` zəncirində ilk doğru şərtdən sonra qalanları yoxlanmır.', 1, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('07843ff0-5317-4b64-842e-3a0a44f48806', '0a6198a8-0a11-4a1e-83dc-542724403e67', 'A', false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('0d2a87fe-ad6e-4984-89fd-de22274241c8', '0a6198a8-0a11-4a1e-83dc-542724403e67', 'B', true, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('68911089-0e85-4b77-80ac-a7b3baa8c82d', '0a6198a8-0a11-4a1e-83dc-542724403e67', 'A və B ikisi də', false, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_questions (id, quiz_id, question_type, prompt, code_snippet, code_language, explanation, points, sort_order)
VALUES ('cd8bc4de-ef56-45b7-838f-6b7ef712c4c0', 'd0a8d077-89a2-44c5-89af-8e9c66540e0c', 'single_choice', 'Bu kod ekrana nə çıxarır?', 'bal = 85
if bal >= 50:
    print("Keçdi")
if bal >= 80:
    print("Əla")', 'python', 'Ayrı yazılmış `if`-lər müstəqildir: `85 >= 50` və `85 >= 80` ikisi də doğrudur, ona görə iki mesaj çıxır.', 1, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('a8c11567-8db7-4b86-8242-3516c3cfc2c7', 'cd8bc4de-ef56-45b7-838f-6b7ef712c4c0', 'Keçdi', false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('7b446393-7d0f-4fcd-8f3a-5ff5439c111c', 'cd8bc4de-ef56-45b7-838f-6b7ef712c4c0', 'Əla', false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('f6868ed8-def2-47cc-899e-8318d7712b14', 'cd8bc4de-ef56-45b7-838f-6b7ef712c4c0', 'Keçdi
Əla', true, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quizzes (id, lesson_id, locale, title, description, passing_score_percent, max_attempts, status)
VALUES ('2cca610e-18cb-4707-8455-735daca70b49', '56b32236-f321-4088-863f-6a741e0ef6e9', 'az', '3.4 Layihə yoxlaması', 'Layihənin məntiqini yoxlayın.', 70, NULL, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_questions (id, quiz_id, question_type, prompt, code_snippet, code_language, explanation, points, sort_order)
VALUES ('62239de3-e122-40f6-8128-51fa1b1757c3', '2cca610e-18cb-4707-8455-735daca70b49', 'single_choice', 'Niyə boş ad yoxlaması `ad.lower() in parol.lower()` yoxlamasından əvvəl yazılmalıdır?', NULL, NULL, '`"" in "abc"` nəticəsi `True`-dur. Boş adı əvvəl tutmasaq, o səhv mesajla nəticələnər. Python şərtləri yuxarıdan aşağı yoxlayır.', 1, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('f967b014-b8bd-4b12-8513-e958af3a72b0', '62239de3-e122-40f6-8128-51fa1b1757c3', 'Çünki boş mətn hər mətnin içində var sayılır', true, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('ed18f9f3-35b8-4b1e-87fc-0ee21c598be2', '62239de3-e122-40f6-8128-51fa1b1757c3', 'Çünki `in` boş mətnlə işləmir', false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('2a8253bd-8197-4174-8bb9-251aed1a17a9', '62239de3-e122-40f6-8128-51fa1b1757c3', 'Çünki Python şərtləri aşağıdan yuxarı yoxlayır', false, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_questions (id, quiz_id, question_type, prompt, code_snippet, code_language, explanation, points, sort_order)
VALUES ('027044b5-a36c-4147-8e1f-e80be06b4109', '2cca610e-18cb-4707-8455-735daca70b49', 'single_choice', 'Parol tam 8 simvoldursa, `len(parol) < 8` nəticəsi nədir?', NULL, NULL, '`8 < 8` yalandır. Qayda "ən azı 8" olduğundan tam 8 simvol qəbul edilir. Bu sərhəd halı olduğu üçün mütləq test edilməlidir.', 1, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('fed9fe63-a8f6-4efc-84ce-eb6651b9c1c5', '027044b5-a36c-4147-8e1f-e80be06b4109', 'True — parol rədd olunur', false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('c7909d20-7964-480b-862d-ee7228ec602a', '027044b5-a36c-4147-8e1f-e80be06b4109', 'False — parol qəbul olunur', true, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('1e09bb9e-029c-4555-88f1-7223b8626adc', '027044b5-a36c-4147-8e1f-e80be06b4109', 'Xəta verir', false, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_questions (id, quiz_id, question_type, prompt, code_snippet, code_language, explanation, points, sort_order)
VALUES ('9306cbea-7806-4a05-84d6-2644061a399f', '2cca610e-18cb-4707-8455-735daca70b49', 'single_choice', 'Bu kod ekrana nə çıxarır?', 'ad = "Aysel "
ad.strip()
print(ad.lower() in "ayselpass1")', 'python', '`strip()` nəticəsi `ad`-a yazılmadığı üçün `ad` sonunda boşluqla qalır: `"aysel "`. Parolda `"aysel "` yoxdur, nəticə `False`.', 1, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('b9f6b0b6-9e02-4e36-8952-6faea8fc35fd', '9306cbea-7806-4a05-84d6-2644061a399f', 'True', false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('9f3d7578-d88a-4585-8450-03349d76f1cc', '9306cbea-7806-4a05-84d6-2644061a399f', 'Xəta verir', false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('c0684ab3-e9fc-484b-88ca-a370e8b8d0f3', '9306cbea-7806-4a05-84d6-2644061a399f', 'False', true, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quizzes (id, lesson_id, locale, title, description, passing_score_percent, max_attempts, status)
VALUES ('9dad2078-9269-498f-8464-152ab9987390', '30000000-0000-4000-8000-000000000009', 'az', 'Dərs 4.1 üzrə qısa test', 'for dövrü və range() biliklərini yoxla.', 70, NULL, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_questions (id, quiz_id, question_type, prompt, code_snippet, code_language, explanation, points, sort_order)
VALUES ('e09e884e-e404-48eb-825c-711618fe7d29', '9dad2078-9269-498f-8464-152ab9987390', 'single_choice', 'Bu kod nə çap edir? (Hər ədəd ayrı sətirdə)', 'for i in range(4):
    print(i)', 'python', 'range(4) 0, 1, 2, 3 verir. Stop (4) daxil olmur və saymaq 0-dan başlayır.', 1, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('b21eac2d-b273-4bbf-83b9-cee8ed525d7c', 'e09e884e-e404-48eb-825c-711618fe7d29', '0, 1, 2, 3', true, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('cff64c73-3efa-4b64-8f59-1c8e79245068', 'e09e884e-e404-48eb-825c-711618fe7d29', '1, 2, 3, 4', false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('8c54a143-41d3-46e2-8469-be8b9abca3ff', 'e09e884e-e404-48eb-825c-711618fe7d29', '0, 1, 2, 3, 4', false, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_questions (id, quiz_id, question_type, prompt, code_snippet, code_language, explanation, points, sort_order)
VALUES ('44d3fb13-2ba3-48ab-8cf2-b560c5826833', '9dad2078-9269-498f-8464-152ab9987390', 'single_choice', 'range(2, 8, 2) hansı ədədləri verir?', NULL, NULL, '2-dən başlayır, 2-2 artır: 2, 4, 6. Növbəti 8 olardı, amma stop daxil olmur.', 1, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('1c141c16-3314-42bd-82ba-43c3bceefacb', '44d3fb13-2ba3-48ab-8cf2-b560c5826833', '2, 4, 6', true, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('c45f8466-7124-4dd4-83d9-48d77c61f2bf', '44d3fb13-2ba3-48ab-8cf2-b560c5826833', '2, 4, 6, 8', false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('44f7adaf-8ade-4665-8e47-c6a67cadf627', '44d3fb13-2ba3-48ab-8cf2-b560c5826833', '4, 6, 8', false, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_questions (id, quiz_id, question_type, prompt, code_snippet, code_language, explanation, points, sort_order)
VALUES ('ac6a4bf6-8e7d-4643-87d5-29835966c1fc', '9dad2078-9269-498f-8464-152ab9987390', 'single_choice', 'range(5, 0, -1) hansı ədədləri verir?', NULL, NULL, 'Mənfi addım geriyə sayır: 5, 4, 3, 2, 1. 0 stop olduğu üçün daxil olmur.', 1, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('208bacc8-1e03-43b9-8095-4d50d5b58234', 'ac6a4bf6-8e7d-4643-87d5-29835966c1fc', '5, 4, 3, 2, 1', true, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('51a74d09-c593-436c-8b83-8851b47ac9fb', 'ac6a4bf6-8e7d-4643-87d5-29835966c1fc', '5, 4, 3, 2, 1, 0', false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('b496430d-feb3-4032-8bc2-5a8e96f29fe7', 'ac6a4bf6-8e7d-4643-87d5-29835966c1fc', '4, 3, 2, 1, 0', false, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_questions (id, quiz_id, question_type, prompt, code_snippet, code_language, explanation, points, sort_order)
VALUES ('f883e1a4-5e3b-48ce-8e2c-bf8d5d297e31', '9dad2078-9269-498f-8464-152ab9987390', 'single_choice', 'Bu kod sonda nə çap edir?', 'cem = 0
for i in range(1, 4):
    cem = cem + i
print(cem)', 'python', 'i = 1, 2, 3 olur. cem: 0+1=1, 1+2=3, 3+3=6. Sonda 6 çap olunur (print dövrdən kənardadır).', 1, 4)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('9a905598-6177-4d73-8951-49c73821cdc3', 'f883e1a4-5e3b-48ce-8e2c-bf8d5d297e31', '6', true, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('bf0b414c-ff9f-42a3-8cf7-d6a9f3acf22a', 'f883e1a4-5e3b-48ce-8e2c-bf8d5d297e31', '3', false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('518ba03c-1c70-4e59-8531-e6a693b236ea', 'f883e1a4-5e3b-48ce-8e2c-bf8d5d297e31', '10', false, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quizzes (id, lesson_id, locale, title, description, passing_score_percent, max_attempts, status)
VALUES ('53b1b954-fdb8-4293-84d5-f89e4e8870e8', '48693cb3-121b-441e-84f6-bb120070f3fd', 'az', 'Dərs 4.2 üzrə qısa test', 'while dövrü biliklərini yoxla.', 70, NULL, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_questions (id, quiz_id, question_type, prompt, code_snippet, code_language, explanation, points, sort_order)
VALUES ('f469fabd-de18-4aa5-82e7-cada8107e973', '53b1b954-fdb8-4293-84d5-f89e4e8870e8', 'single_choice', 'Bu kod nə çap edir? (Hər ədəd ayrı sətirdə)', 'i = 3
while i > 0:
    print(i)
    i = i - 1', 'python', 'i = 3 → çap 3, i = 2; çap 2, i = 1; çap 1, i = 0. İndi 0 > 0 False olur və dövr bitir.', 1, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('a16f7675-ae74-4dee-8276-3117c93a4c9e', 'f469fabd-de18-4aa5-82e7-cada8107e973', '3, 2, 1', true, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('925701d4-b5ae-49fd-8ca2-661586b6c328', 'f469fabd-de18-4aa5-82e7-cada8107e973', '3, 2, 1, 0', false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('335ecf0d-7813-4106-89a1-77bde6851f43', 'f469fabd-de18-4aa5-82e7-cada8107e973', '2, 1, 0', false, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_questions (id, quiz_id, question_type, prompt, code_snippet, code_language, explanation, points, sort_order)
VALUES ('57994fa9-0b44-4d1f-88f0-82199b2836f3', '53b1b954-fdb8-4293-84d5-f89e4e8870e8', 'single_choice', 'Bu kodda bədən neçə dəfə işləyir?', 'x = 10
while x < 10:
    print("a")
    x = x + 1', 'python', 'Şərt ilk yoxlamada 10 < 10 yəni False-dur. Bədən heç bir dəfə işləmir.', 1, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('e0898bd3-571f-4017-8022-f3852b93b481', '57994fa9-0b44-4d1f-88f0-82199b2836f3', 'Heç bir dəfə', true, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('343e4c19-48ee-45f8-8d81-c486c71cd693', '57994fa9-0b44-4d1f-88f0-82199b2836f3', 'Bir dəfə', false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('2be3430e-4cab-4f19-84bf-632ffb2d6263', '57994fa9-0b44-4d1f-88f0-82199b2836f3', 'Sonsuz dəfə', false, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_questions (id, quiz_id, question_type, prompt, code_snippet, code_language, explanation, points, sort_order)
VALUES ('e57a6aaf-673a-4609-867b-b2db7c71295e', '53b1b954-fdb8-4293-84d5-f89e4e8870e8', 'single_choice', 'Aşağıdakı kod niyə sonsuz dövrdür?', 'sayac = 1
while sayac <= 3:
    print(sayac)', 'python', 'sayac dövrün içində heç dəyişmir, həmişə 1-dir. 1 <= 3 həmişə True olduğu üçün dövr bitmir.', 1, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('b68d4c05-e8c5-4edb-854d-1c28b48627aa', 'e57a6aaf-673a-4609-867b-b2db7c71295e', 'sayac dövrün içində artırılmır', true, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('1b50c968-7bef-415a-8ec5-b0f7988de258', 'e57a6aaf-673a-4609-867b-b2db7c71295e', 'print() dövrdə işləmir', false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('0f4e4701-8e54-4b58-83a1-cbbdfdfe83e6', 'e57a6aaf-673a-4609-867b-b2db7c71295e', 'while həmişə sonsuzdur', false, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_questions (id, quiz_id, question_type, prompt, code_snippet, code_language, explanation, points, sort_order)
VALUES ('2d83a4f7-90a2-49ae-8575-aa3d109d2828', '53b1b954-fdb8-4293-84d5-f89e4e8870e8', 'single_choice', 'İstifadəçi 0 yazana qədər ədəd oxumaq lazımdır. Hansı dövr daha uyğundur?', NULL, NULL, 'Təkrarların sayı əvvəlcədən məlum deyil, yalnız dayanma şərti məlumdur. Belə hallarda while istifadə olunur.', 1, 4)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('0ca3c4d6-c7bf-4556-8cb1-1350902d97e5', '2d83a4f7-90a2-49ae-8575-aa3d109d2828', 'while', true, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('d4947f3d-0269-4fbe-8996-a691aaab82e9', '2d83a4f7-90a2-49ae-8575-aa3d109d2828', 'for range(10)', false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('651a54fa-795f-4d87-8628-9495b9bb10be', '2d83a4f7-90a2-49ae-8575-aa3d109d2828', 'heç biri olmaz', false, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quizzes (id, lesson_id, locale, title, description, passing_score_percent, max_attempts, status)
VALUES ('890e8621-1c20-4f37-8f38-f5eace7d14b4', 'cf17e462-4c6c-4830-89ed-e6cde6b46ce5', 'az', 'Dərs 4.3 üzrə qısa test', 'break və continue əmrlərinin davranışını yoxla.', 70, NULL, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_questions (id, quiz_id, question_type, prompt, code_snippet, code_language, explanation, points, sort_order)
VALUES ('ce21fb62-0f98-4f33-8894-2dd8e2a58d2a', '890e8621-1c20-4f37-8f38-f5eace7d14b4', 'single_choice', 'Bu kod ekrana nə çıxarır?', 'for i in range(4):
    if i == 2:
        break
    print(i)', 'python', '`i = 2` olduqda `break` dövrü tam dayandırır, ona görə yalnız 0 və 1 çap olunur.', 1, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('d44041f1-5d64-40cd-8edb-064129baa958', 'ce21fb62-0f98-4f33-8894-2dd8e2a58d2a', '0
1', true, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('95bd597a-28d5-4ba9-8b0a-f9720cb95cc8', 'ce21fb62-0f98-4f33-8894-2dd8e2a58d2a', '0
1
2', false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('f187009e-1efa-4f3e-85d5-26899782ba08', 'ce21fb62-0f98-4f33-8894-2dd8e2a58d2a', '0
1
3', false, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_questions (id, quiz_id, question_type, prompt, code_snippet, code_language, explanation, points, sort_order)
VALUES ('51077e24-798d-4d81-8f42-5995cea5692c', '890e8621-1c20-4f37-8f38-f5eace7d14b4', 'single_choice', 'Bu kod ekrana nə çıxarır?', 'for i in range(4):
    if i == 2:
        continue
    print(i)', 'python', '`i = 2` olduqda `continue` yalnız həmin təkrardakı `print(i)`-ni atlayır, dövr `i = 3` ilə davam edir.', 1, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('ccf242ad-a020-4d64-8df9-672413ee7dfd', '51077e24-798d-4d81-8f42-5995cea5692c', '0
1', false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('1f345408-a725-423a-8c4b-31b9e0818798', '51077e24-798d-4d81-8f42-5995cea5692c', '0
1
3', true, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('240a62ab-e1bc-4c73-89c6-d8d438447a72', '51077e24-798d-4d81-8f42-5995cea5692c', '0
1
2
3', false, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_questions (id, quiz_id, question_type, prompt, code_snippet, code_language, explanation, points, sort_order)
VALUES ('130f8673-1c51-496a-8c64-3935952d4b81', '890e8621-1c20-4f37-8f38-f5eace7d14b4', 'single_choice', '`while True:` dövrünün sonsuz olmaması üçün nə lazımdır?', NULL, NULL, '`while True:` şərti həmişə doğrudur; dövrdən çıxmağın yeganə normal yolu içəridə `break` icra olunmasıdır.', 1, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('d8875273-d4ed-4894-876f-cdf4b00661a1', '130f8673-1c51-496a-8c64-3935952d4b81', 'Heç nə, Python özü 100 təkrardan sonra dayandırır', false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('c8869fe0-d466-48da-8122-97d1bdee76e2', '130f8673-1c51-496a-8c64-3935952d4b81', 'Sonunda `continue` yazılmalıdır', false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('941ca76e-3122-48a1-8e33-1441263a8bfa', '130f8673-1c51-496a-8c64-3935952d4b81', 'Dövrün içində müəyyən şərtdə işləyən `break` olmalıdır', true, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quizzes (id, lesson_id, locale, title, description, passing_score_percent, max_attempts, status)
VALUES ('ed5e09f1-2a65-4e43-8900-e3ca65d4770e', 'e8b69278-0ea1-4876-8579-992a160c2331', 'az', 'Dərs 4.4 üzrə qısa test', 'İç-içə dövrlərin təkrar sayını və çıxışını yoxla.', 70, NULL, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_questions (id, quiz_id, question_type, prompt, code_snippet, code_language, explanation, points, sort_order)
VALUES ('90e1ae3a-cdb6-43a4-8cdb-a0620ca631c4', 'ed5e09f1-2a65-4e43-8900-e3ca65d4770e', 'single_choice', 'Bu kodda `print("*")` cəmi neçə dəfə icra olunur?', 'for i in range(3):
    for j in range(4):
        print("*")', 'python', 'Xarici dövr 3 dəfə, hər dəfəsində daxili dövr 4 dəfə işləyir: 3 × 4 = 12.', 1, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('d1536509-4c23-459f-8ec4-cbb69fc7474d', '90e1ae3a-cdb6-43a4-8cdb-a0620ca631c4', '7 dəfə', false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('d5d99bf9-cbae-458a-8f53-ca284e09ee22', '90e1ae3a-cdb6-43a4-8cdb-a0620ca631c4', '12 dəfə', true, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('f9b53835-89de-420c-817a-c17aef577c2c', '90e1ae3a-cdb6-43a4-8cdb-a0620ca631c4', '3 dəfə', false, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_questions (id, quiz_id, question_type, prompt, code_snippet, code_language, explanation, points, sort_order)
VALUES ('55de96b6-ee37-43f8-83b5-dd1349ed27fb', 'ed5e09f1-2a65-4e43-8900-e3ca65d4770e', 'single_choice', 'Bu kod ekrana nə çıxarır?', 'print("A", end="")
print("B")', 'python', '`end=""` yeni sətrə keçmənin qarşısını alır, ona görə `A` və `B` yan-yana `AB` kimi çap olunur.', 1, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('61fa9baf-86a9-4e8a-8f73-735364445faa', '55de96b6-ee37-43f8-83b5-dd1349ed27fb', 'AB', true, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('112a846e-2a56-433e-89b5-2f2e629db93c', '55de96b6-ee37-43f8-83b5-dd1349ed27fb', 'A
B', false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('34e79a2c-6670-4747-8046-6e7940ea3326', '55de96b6-ee37-43f8-83b5-dd1349ed27fb', 'AABB', false, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_questions (id, quiz_id, question_type, prompt, code_snippet, code_language, explanation, points, sort_order)
VALUES ('8f6f5e72-74ea-44fc-80d0-bfdde090c244', 'ed5e09f1-2a65-4e43-8900-e3ca65d4770e', 'single_choice', 'Daxili dövrün içində yazılmış `break` nəyi dayandırır?', NULL, NULL, '`break` həmişə yalnız bilavasitə içində olduğu ən yaxın dövrü dayandırır.', 1, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('260274b5-20e4-46e1-87d9-1b431486cc79', '8f6f5e72-74ea-44fc-80d0-bfdde090c244', 'Həm daxili, həm də xarici dövrü tam dayandırır', false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('40e71334-594c-4e0f-804d-858b3fc423a4', '8f6f5e72-74ea-44fc-80d0-bfdde090c244', 'Yalnız xarici dövrü dayandırır', false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('2bd0349a-d102-40f5-8127-729b0c289644', '8f6f5e72-74ea-44fc-80d0-bfdde090c244', 'Yalnız daxili dövrü; xarici dövr növbəti təkrarı ilə davam edir', true, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quizzes (id, lesson_id, locale, title, description, passing_score_percent, max_attempts, status)
VALUES ('f7e2a600-6eec-440a-84b0-765f1de94c9c', '8e76da91-e4d2-45ae-8563-79d7eb3c695a', 'az', 'Dərs 4.5 Layihə testi', 'Gizli ədəd oyununun məntiqini yoxla.', 70, NULL, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_questions (id, quiz_id, question_type, prompt, code_snippet, code_language, explanation, points, sort_order)
VALUES ('8f57cdc9-567b-4a16-8d61-37daf0b92369', 'f7e2a600-6eec-440a-84b0-765f1de94c9c', 'single_choice', 'Niyə `cehd = 0` sətri `while` dövründən əvvəl yazılmalıdır?', NULL, NULL, 'Akkumulyator və sayğac dəyişənləri dövrdən əvvəl bir dəfə başlanğıc dəyər almalı, dövrün içində isə yalnız artırılmalıdır.', 1, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('32df83b0-4df0-43a5-8534-4ddd5dcd9522', '8f57cdc9-567b-4a16-8d61-37daf0b92369', 'Dövrün içində yazılsa hər təkrarda sıfırlanar və cəhdləri düzgün saymaz', true, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('a5048316-0526-4465-8d35-ed6cf960884d', '8f57cdc9-567b-4a16-8d61-37daf0b92369', 'Python dövrün içində dəyişən yaratmağa icazə vermir', false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('4032da16-866a-4e23-8ab8-48c25cf91f17', '8f57cdc9-567b-4a16-8d61-37daf0b92369', '`while` yalnız `cehd = 0` olduqda işləyir', false, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_questions (id, quiz_id, question_type, prompt, code_snippet, code_language, explanation, points, sort_order)
VALUES ('7f9d0aa0-bf13-4d65-81fd-97aef1d806b8', 'f7e2a600-6eec-440a-84b0-765f1de94c9c', 'single_choice', 'Oyunçu 1-ci cəhddə 42 yazdıqda `cehd = cehd + 1` sətri `if`-dən əvvəl yazılıbsa, ekrana nə çıxır?', NULL, NULL, '`cehd` əvvəl 0 idi, `input()`-dan dərhal sonra 1 oldu və `else` qolunda 1 kimi çap edildi.', 1, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('babc3e9f-17b5-4ad9-8223-67b7824edffe', '7f9d0aa0-bf13-4d65-81fd-97aef1d806b8', 'Tapdın! Cəhd sayı: 0', false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('48fc788d-89fa-4de1-8cd4-3287a17df5bd', '7f9d0aa0-bf13-4d65-81fd-97aef1d806b8', 'Tapdın! Cəhd sayı: 1', true, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('c1b58a00-045b-4da5-8114-d201e6d03d52', '7f9d0aa0-bf13-4d65-81fd-97aef1d806b8', 'Çox kiçik', false, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_questions (id, quiz_id, question_type, prompt, code_snippet, code_language, explanation, points, sort_order)
VALUES ('b124e223-78ce-4b25-8433-5a8b3bb6908c', 'f7e2a600-6eec-440a-84b0-765f1de94c9c', 'single_choice', 'Cəhd limiti olan oyunda dövrdən sonra `if not tapildi:` nə vaxt işləyir?', NULL, NULL, '`if not tapildi:` dövrdən kənardadır (girintisizdir) və yalnız `tapildi` dəyişəni `False` qaldıqda icra olunur.', 1, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('5ae2f7a5-8816-4620-8e8c-a5c664d85123', 'b124e223-78ce-4b25-8433-5a8b3bb6908c', 'Oyunçu ilk cəhddə tapdıqda', false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('f9a8325e-a27f-49c5-81ef-11d5bc8b6d4a', 'b124e223-78ce-4b25-8433-5a8b3bb6908c', 'Hər cəhddən sonra', false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('b8704697-b172-4e21-8c44-bf13e88a6b86', 'b124e223-78ce-4b25-8433-5a8b3bb6908c', 'Yalnız bütün cəhdlər bitdikdə və oyunçu gizli ədədi heç bir cəhddə tapmadıqda', true, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quizzes (id, lesson_id, locale, title, description, passing_score_percent, max_attempts, status)
VALUES ('6563b031-45ad-4541-8a43-9774c3f2f1e2', 'bfcd68b3-39e2-48ab-8ea3-5301ca11b458', 'az', 'Dərs 5.1 üzrə qısa test', 'Siyahı indeksləri, append() və pop() biliklərini yoxla.', 70, NULL, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_questions (id, quiz_id, question_type, prompt, code_snippet, code_language, explanation, points, sort_order)
VALUES ('1d15e5ad-a212-4c89-869b-7cb0af62911e', '6563b031-45ad-4541-8a43-9774c3f2f1e2', 'single_choice', 'Bu kod ekrana nə çıxarır?', 'x = [10, 20, 30]
print(x[1])', 'python', 'İndekslər 0-dan başlayır: `x[0]` 10, `x[1]` isə 20-dir.', 1, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('7346a9e8-945f-4fe3-84ec-0d7c303c8f81', '1d15e5ad-a212-4c89-869b-7cb0af62911e', '20', true, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('6075d328-92ee-454c-8588-8a23cd1a318b', '1d15e5ad-a212-4c89-869b-7cb0af62911e', '10', false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('38832fc7-cc55-4f61-86e5-de507f52ffbf', '1d15e5ad-a212-4c89-869b-7cb0af62911e', '30', false, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_questions (id, quiz_id, question_type, prompt, code_snippet, code_language, explanation, points, sort_order)
VALUES ('4ee3f9ce-42e3-49f8-8b29-e586f6d172e8', '6563b031-45ad-4541-8a43-9774c3f2f1e2', 'single_choice', 'Bu kod işlədikdən sonra `a` siyahısı necə olur?', 'a = [1, 2, 3]
a[1] = 5
a.append(4)
print(a)', 'python', '`a[1] = 5` 1-ci indeksdəki 2-ni 5 edir, `a.append(4)` isə sona 4 əlavə edir.', 1, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('f88c3ff9-ba92-432d-8d23-6ffe9aab240f', '4ee3f9ce-42e3-49f8-8b29-e586f6d172e8', '[5, 2, 3, 4]', false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('1736cd3a-5d52-4167-8533-20277f911b27', '4ee3f9ce-42e3-49f8-8b29-e586f6d172e8', '[1, 5, 3, 4]', true, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('762fe693-e19f-458c-881c-af331d755be6', '4ee3f9ce-42e3-49f8-8b29-e586f6d172e8', 'None', false, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_questions (id, quiz_id, question_type, prompt, code_snippet, code_language, explanation, points, sort_order)
VALUES ('b88b877d-b325-4865-8aa8-09787724698b', '6563b031-45ad-4541-8a43-9774c3f2f1e2', 'single_choice', 'Niyə `a = a.append(10)` yazmaq səhvdir?', NULL, NULL, 'Siyahını dəyişdirən metodlar (`append`, `sort`, `reverse`) yeni siyahı qaytarmır, `None` qaytarır.', 1, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('875874f1-1a8d-4227-843c-505c9cd18f9c', 'b88b877d-b325-4865-8aa8-09787724698b', 'Python-da `append` adlı metod yoxdur', false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('7870eaf9-3ff1-4956-83b7-c494750a6e2c', 'b88b877d-b325-4865-8aa8-09787724698b', '`append()` yalnız mətnlərlə işləyir', false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('bb48ef9d-8499-44dc-8614-09044e843517', 'b88b877d-b325-4865-8aa8-09787724698b', '`append()` siyahını yerində dəyişir və geri `None` qaytarır; nəticədə `a` `None` olur', true, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quizzes (id, lesson_id, locale, title, description, passing_score_percent, max_attempts, status)
VALUES ('9d262820-76b2-402c-8065-771bcf2e6ea3', '07c4692f-ce69-435b-86a6-d4e81136a465', 'az', 'Dərs 5.2 üzrə qısa test', 'Dilimləmə, split/join və siyahı referansları üzrə biliklərini yoxla.', 70, NULL, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_questions (id, quiz_id, question_type, prompt, code_snippet, code_language, explanation, points, sort_order)
VALUES ('eac6a6be-0777-41ec-8e9b-90cfa71e8a3e', '9d262820-76b2-402c-8065-771bcf2e6ea3', 'single_choice', 'Bu kod ekrana nə çıxarır?', 'a = [10, 20, 30, 40]
print(a[1:3])', 'python', '`a[1:3]` 1 və 2-ci indeksləri götürür, sağ sərhəd (3) daxil deyil.', 1, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('3eb7d707-f6d9-4d76-8445-03604be1c66f', 'eac6a6be-0777-41ec-8e9b-90cfa71e8a3e', '[20, 30]', true, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('deb205ed-aba7-4c45-8e60-cb66a221667b', 'eac6a6be-0777-41ec-8e9b-90cfa71e8a3e', '[10, 20, 30]', false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('7ed14e02-f8d3-4c2b-803a-435ffa57f0cf', 'eac6a6be-0777-41ec-8e9b-90cfa71e8a3e', '[20, 30, 40]', false, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_questions (id, quiz_id, question_type, prompt, code_snippet, code_language, explanation, points, sort_order)
VALUES ('6d17e2c1-93bc-437e-821a-be9dac9cb1ab', '9d262820-76b2-402c-8065-771bcf2e6ea3', 'single_choice', 'Bu kod ekrana nə çıxarır?', 'a = [1, 2]
b = a
b.append(9)
print(a)', 'python', '`b = a` yeni siyahı yaratmır; `a` və `b` eyni siyahıya baxır. `b`-yə əlavə olunan 9 `a`-da da görünür.', 1, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('0c8f43b8-a15c-4d32-8d11-2042fb576ed0', '6d17e2c1-93bc-437e-821a-be9dac9cb1ab', '[1, 2]', false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('0bf2097b-1b65-452a-8b58-81500c3643b3', '6d17e2c1-93bc-437e-821a-be9dac9cb1ab', '[1, 2, 9]', true, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('83577dcc-41dc-46de-8344-aa38919c0bcd', '6d17e2c1-93bc-437e-821a-be9dac9cb1ab', 'Xəta verir', false, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_questions (id, quiz_id, question_type, prompt, code_snippet, code_language, explanation, points, sort_order)
VALUES ('13500642-5f38-4274-872a-0de49d812337', '9d262820-76b2-402c-8065-771bcf2e6ea3', 'single_choice', '`"a-b-c".split("-")` ifadəsinin nəticəsi nədir?', NULL, NULL, '`split("-")` mətni tire işarələrinə görə bölüb 3 elementli siyahı qaytarır.', 1, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('40aa5e39-4cce-41a4-8979-f1d19038c524', '13500642-5f38-4274-872a-0de49d812337', '''abc''', false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('fe2260d8-0ead-4d8d-8071-7d7b5fda7584', '13500642-5f38-4274-872a-0de49d812337', '[''a-b-c'']', false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('13fccc4b-880e-464e-8dc5-f8f564d55342', '13500642-5f38-4274-872a-0de49d812337', '[''a'', ''b'', ''c'']', true, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quizzes (id, lesson_id, locale, title, description, passing_score_percent, max_attempts, status)
VALUES ('f2678f14-d76b-4a19-84be-0ae79981cbdf', 'c91e4d5f-b672-499f-8637-36d54ba8d641', 'az', 'Dərs 5.3 üzrə qısa test', 'Tuple və Set xüsusiyyətlərini yoxla.', 70, NULL, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_questions (id, quiz_id, question_type, prompt, code_snippet, code_language, explanation, points, sort_order)
VALUES ('e7813adc-97b4-494e-8c38-c01b5bc3585d', 'f2678f14-d76b-4a19-84be-0ae79981cbdf', 'single_choice', '`list` və `tuple` arasındakı əsas fərq nədir?', NULL, NULL, 'Hər ikisi sıralı və indekslidir (0-dan başlayır), amma `tuple` yaradıldıqdan sonra dəyişdirilə bilmir.', 1, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('8f7347c7-1feb-418c-84d9-f6df990900c5', 'e7813adc-97b4-494e-8c38-c01b5bc3585d', '`list` dəyişəbiləndir (mutable), `tuple` isə dəyişməzdir (immutable)', true, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('ddab982e-7fe5-48b4-82eb-6abe17f18d4a', 'e7813adc-97b4-494e-8c38-c01b5bc3585d', '`tuple` içində yalnız rəqəm saxlamaq olur', false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('24620a31-096c-4503-8181-b56e7b0e3a9b', 'e7813adc-97b4-494e-8c38-c01b5bc3585d', '`tuple`-da indeks 1-dən başlayır', false, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_questions (id, quiz_id, question_type, prompt, code_snippet, code_language, explanation, points, sort_order)
VALUES ('e096fe56-4261-4f79-81f2-1bdcdecad8b4', 'f2678f14-d76b-4a19-84be-0ae79981cbdf', 'single_choice', 'Bu kod ekrana nə çıxarır?', 's = {1, 2, 2, 3, 3}
print(len(s))', 'python', 'Çoxluq (`set`) təkrarlanan `2` və `3` elementlərini avtomatik silir, yalnız `{1, 2, 3}` qalır (`len` = 3).', 1, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('02c84f1b-2b93-4781-8e99-c6fc963edce0', 'e096fe56-4261-4f79-81f2-1bdcdecad8b4', '5', false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('e1e7f20b-080e-4bc4-8e8c-8cb69170a9a4', 'e096fe56-4261-4f79-81f2-1bdcdecad8b4', '3', true, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('307773a7-29cb-418d-8ec2-3aa322b52d6e', 'e096fe56-4261-4f79-81f2-1bdcdecad8b4', 'Xəta verir', false, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_questions (id, quiz_id, question_type, prompt, code_snippet, code_language, explanation, points, sort_order)
VALUES ('7d74bdcd-0226-4999-855a-97c053dfd30a', 'f2678f14-d76b-4a19-84be-0ae79981cbdf', 'single_choice', 'Boş çoxluq (`set`) necə yaradılır?', NULL, NULL, '`{}` boş lüğət (`dict`), `()` isə boş kortej (`tuple`) yaradır. Boş çoxluq yalnız `set()` ilə yaradılır.', 1, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('7166fb8e-7cf0-4976-8d7a-6a084979601a', '7d74bdcd-0226-4999-855a-97c053dfd30a', '`s = {}`', false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('ce517ee5-2590-4ad1-80ae-def837ca7043', '7d74bdcd-0226-4999-855a-97c053dfd30a', '`s = ()`', false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('134d6e76-229d-4504-8401-8c97c039be41', '7d74bdcd-0226-4999-855a-97c053dfd30a', '`s = set()`', true, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quizzes (id, lesson_id, locale, title, description, passing_score_percent, max_attempts, status)
VALUES ('77ddfb04-19b6-49d9-894e-dbf7ebdaecfa', '39c6f156-3eb5-4564-84ec-a9c105720431', 'az', 'Dərs 5.4 üzrə qısa test', 'Lüğət əməliyyatlarını yoxla.', 70, NULL, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_questions (id, quiz_id, question_type, prompt, code_snippet, code_language, explanation, points, sort_order)
VALUES ('b32c93d7-3809-4de6-8073-1acee2797901', '77ddfb04-19b6-49d9-894e-dbf7ebdaecfa', 'single_choice', 'Bu kod ekrana nə çıxarır?', 'd = {"a": 5}
print(d.get("b", 0))', 'python', '`"b"` açarı lüğətdə yoxdur, amma `.get("b", 0)` xəta vermək əvəzinə göstərilən default dəyəri (`0`) qaytarır.', 1, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('695b5509-1fa1-4f6a-8308-a59ac82f898a', 'b32c93d7-3809-4de6-8073-1acee2797901', '0', true, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('59bc9ec6-802a-4dc2-8896-93038ceb5417', 'b32c93d7-3809-4de6-8073-1acee2797901', 'KeyError xətası', false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('a3cff9cd-615b-4cb7-8619-275c469be23c', 'b32c93d7-3809-4de6-8073-1acee2797901', '5', false, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_questions (id, quiz_id, question_type, prompt, code_snippet, code_language, explanation, points, sort_order)
VALUES ('82aa503f-5c78-4452-8c92-8b9af14fce71', '77ddfb04-19b6-49d9-894e-dbf7ebdaecfa', 'single_choice', 'Bu kod işlədikdən sonra `d` lüğətində neçə cütlük olur?', 'd = {"x": 1, "y": 2}
d["x"] = 9
print(len(d))', 'python', 'Lüğətdə açarlar unikaldır: `d["x"] = 9` yeni cütlük yaratmır, mövcud `"x"` açarının dəyərini 9 edir.', 1, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('36fccb67-6cab-49e5-8a8a-fede3a54bc0f', '82aa503f-5c78-4452-8c92-8b9af14fce71', '3 cütlük', false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('ae9cf819-6dbb-4b98-8490-8043aad51e2b', '82aa503f-5c78-4452-8c92-8b9af14fce71', '2 cütlük (`{"x": 9, "y": 2}`)', true, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('74e2467f-ca13-4ae9-85dc-92cbd33647c7', '82aa503f-5c78-4452-8c92-8b9af14fce71', '1 cütlük', false, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_questions (id, quiz_id, question_type, prompt, code_snippet, code_language, explanation, points, sort_order)
VALUES ('d3860c50-b014-4e0e-8569-9762ba684d94', '77ddfb04-19b6-49d9-894e-dbf7ebdaecfa', 'single_choice', 'Lüğətin həm açarlarını, həm dəyərlərini eyni anda dövrlə gəzmək üçün hansı metod işlədilir?', NULL, NULL, '`d.items()` hər cütlüyü `(acar, deyer)` korteji kimi qaytarır.', 1, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('8661f160-4f45-496d-80f7-ca4036ebdf7d', 'd3860c50-b014-4e0e-8569-9762ba684d94', '`for acar, deyer in d.values():`', false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('6b8b22e6-a0ef-4603-8778-3a16fe9a34ad', 'd3860c50-b014-4e0e-8569-9762ba684d94', '`for acar, deyer in d.keys():`', false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('2dc85e68-53a5-48bb-83d7-7be30f33667f', 'd3860c50-b014-4e0e-8569-9762ba684d94', '`for acar, deyer in d.items():`', true, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quizzes (id, lesson_id, locale, title, description, passing_score_percent, max_attempts, status)
VALUES ('7e5906c1-491e-4df8-810a-7dc754d0bd03', 'f06ee23c-d08c-44c6-86c0-ebb560b4c723', 'az', 'Dərs 5.5 üzrə qısa test', 'İç-içə məlumat strukturlarını yoxla.', 70, NULL, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_questions (id, quiz_id, question_type, prompt, code_snippet, code_language, explanation, points, sort_order)
VALUES ('6973f7b2-0c4b-43a5-8592-d757a563f4bc', '7e5906c1-491e-4df8-810a-7dc754d0bd03', 'single_choice', 'Bu kod ekrana nə çıxarır?', 'd = {"Aysel": [80, 90]}
print(d["Aysel"][1])', 'python', '`d["Aysel"]` `[80, 90]` siyahısını verir, onun `[1]` indeksi isə `90`-dır.', 1, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('3f3b73ea-d3df-401c-8a0c-26eefc0c27bf', '6973f7b2-0c4b-43a5-8592-d757a563f4bc', '90', true, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('476e308f-9c74-42dc-8015-c7b0965dd0a0', '6973f7b2-0c4b-43a5-8592-d757a563f4bc', '80', false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('35a8dba4-5905-4d2a-856a-9bccb9dbfb67', '6973f7b2-0c4b-43a5-8592-d757a563f4bc', 'Aysel', false, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_questions (id, quiz_id, question_type, prompt, code_snippet, code_language, explanation, points, sort_order)
VALUES ('047d7cbe-6000-4696-8b4c-f6ef4d20ff63', '7e5906c1-491e-4df8-810a-7dc754d0bd03', 'single_choice', '`sinif = [{"ad": "Murad", "bal": 85}]` olduqda `"Murad"` dəyərinə necə çatırıq?', NULL, NULL, '`sinif` siyahıdır (`[0]` birinci lüğəti verir), həmin lüğətin açarı isə `"ad"`-dır.', 1, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('047cbad9-ddc9-432d-84db-d193abcbca22', '047d7cbe-6000-4696-8b4c-f6ef4d20ff63', '`sinif["ad"][0]`', false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('bdb66485-eb95-4fb8-8e1a-975718424817', '047d7cbe-6000-4696-8b4c-f6ef4d20ff63', '`sinif[0]["ad"]`', true, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('d5f30590-7934-4f45-8695-46180580cd24', '047d7cbe-6000-4696-8b4c-f6ef4d20ff63', '`sinif[0][0]`', false, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_questions (id, quiz_id, question_type, prompt, code_snippet, code_language, explanation, points, sort_order)
VALUES ('8e8cc30b-9b09-4722-8fdc-25e6c3e8725c', '7e5906c1-491e-4df8-810a-7dc754d0bd03', 'single_choice', '`jurnal = {}` boş lüğətində `jurnal[ad]` siyahısına ilk dəfə element əlavə etməzdən əvvəl nə etmək lazımdır?', NULL, NULL, 'Adi `dict`-də olmayan açara müraciət `KeyError` verir; əvvəl həmin açar üçün boş siyahı yaradılmalıdır.', 1, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('1d3ff273-b2b7-4c27-8c80-90b509335c1b', '8e8cc30b-9b09-4722-8fdc-25e6c3e8725c', 'Heç nə, Python özü avtomatik siyahı yaradır', false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('4d3cad59-0307-40bd-8859-4f8fe27a25c4', '8e8cc30b-9b09-4722-8fdc-25e6c3e8725c', '`jurnal = []` yazmaq', false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('a0051991-e7fe-4dc7-86f2-3c487a694bf5', '8e8cc30b-9b09-4722-8fdc-25e6c3e8725c', '`if ad not in jurnal: jurnal[ad] = []` ilə boş siyahı yaratmaq', true, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quizzes (id, lesson_id, locale, title, description, passing_score_percent, max_attempts, status)
VALUES ('4d2cfce4-f5f8-4808-8a7c-87cdf4e3065a', 'a736ad27-b438-4985-811f-c907175a9c53', 'az', 'Dərs 6.1 üzrə qısa test', 'def və return biliklərini yoxla.', 70, NULL, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_questions (id, quiz_id, question_type, prompt, code_snippet, code_language, explanation, points, sort_order)
VALUES ('290af681-0615-43ed-8777-ce953887191d', '4d2cfce4-f5f8-4808-8a7c-87cdf4e3065a', 'single_choice', 'İçində `return` yazılmayan funksiya çağırıldıqda nə qaytarır?', NULL, NULL, 'Python-da `return` ifadəsi olmayan hər funksiya bitdikdə avtomatik `None` qaytarır.', 1, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('06a1b747-84a7-44de-8ed7-6a9792d1cc52', '290af681-0615-43ed-8777-ce953887191d', '`None`', true, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('eec8ab53-89af-40d3-890f-52fa0108f560', '290af681-0615-43ed-8777-ce953887191d', '`0`', false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('337c187f-7bce-417c-8449-7dcbe3c7a1f9', '290af681-0615-43ed-8777-ce953887191d', '`SyntaxError` xətası verir', false, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_questions (id, quiz_id, question_type, prompt, code_snippet, code_language, explanation, points, sort_order)
VALUES ('2b0f5fd0-8c95-4fc6-819c-aa53835792a2', '4d2cfce4-f5f8-4808-8a7c-87cdf4e3065a', 'single_choice', 'Bu kod ekrana nə çıxarır?', 'def f():
    return 10
    return 20
print(f())', 'python', '`return 10` icra olunan kimi funksiya dərhal dayanır; ondan aşağıdakı `return 20` heç vaxt işləmir.', 1, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('d904fea0-ccaa-47e1-8266-a6c110921268', '2b0f5fd0-8c95-4fc6-819c-aa53835792a2', '10
20', false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('c8854a65-ab8e-40da-80d9-1f2ad2d18dab', '2b0f5fd0-8c95-4fc6-819c-aa53835792a2', '10', true, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('77269672-5708-479d-8d56-a15e9e5e534f', '2b0f5fd0-8c95-4fc6-819c-aa53835792a2', '30', false, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_questions (id, quiz_id, question_type, prompt, code_snippet, code_language, explanation, points, sort_order)
VALUES ('5723b388-c82e-4d8a-8ea6-3288d8e8cdfa', '4d2cfce4-f5f8-4808-8a7c-87cdf4e3065a', 'single_choice', '`print()` və `return` arasındakı əsas fərq nədir?', NULL, NULL, '`return` funksiyanın çıxış dəyərini proqrama təhvil verir; `print()` isə sadəcə konsola göstərir.', 1, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('a4d3604e-22fc-418f-8981-56128902e5e0', '5723b388-c82e-4d8a-8ea6-3288d8e8cdfa', 'Heç bir fərqi yoxdur, ikisi də eyni işi görür', false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('66867e8d-1ab5-4131-8662-dc76c75a379f', '5723b388-c82e-4d8a-8ea6-3288d8e8cdfa', '`return` yalnız dövrlərin içində işləyir', false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('042db068-e303-4902-8ff9-fcd6ecf21a61', '5723b388-c82e-4d8a-8ea6-3288d8e8cdfa', '`print()` yalnız ekrana mətn çıxarır, `return` isə dəyəri çağırıldığı yerə qaytarır ki, hesablamada istifadə olunsun', true, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quizzes (id, lesson_id, locale, title, description, passing_score_percent, max_attempts, status)
VALUES ('e9aa42a7-1d6a-4446-8fd5-bd8ab98beca3', '76629bce-8a61-477f-854d-58829604ed2a', 'az', 'Dərs 6.2 üzrə qısa test', 'Default və keyword arqument qaydalarını yoxla.', 70, NULL, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_questions (id, quiz_id, question_type, prompt, code_snippet, code_language, explanation, points, sort_order)
VALUES ('1f56a596-ce97-4df2-830c-7d9b7ce4c56f', 'e9aa42a7-1d6a-4446-8fd5-bd8ab98beca3', 'single_choice', 'Bu kod ekrana nə çıxarır?', 'def f(a, b=5):
    return a + b
print(f(10))', 'python', '`b` verilmədiyi üçün onun default dəyəri (`5`) götürülür: `10 + 5 = 15`.', 1, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('110c841f-86e8-49fb-8780-992f2c83ed52', '1f56a596-ce97-4df2-830c-7d9b7ce4c56f', '15', true, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('8e078021-f7cf-4380-87e0-17d67ca70fd9', '1f56a596-ce97-4df2-830c-7d9b7ce4c56f', '10', false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('6396c3bb-673d-4b1b-8edf-9d341885dba2', '1f56a596-ce97-4df2-830c-7d9b7ce4c56f', 'TypeError xətası', false, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_questions (id, quiz_id, question_type, prompt, code_snippet, code_language, explanation, points, sort_order)
VALUES ('aa93b4c8-2aa5-4011-88fe-6365fdc6cf65', 'e9aa42a7-1d6a-4446-8fd5-bd8ab98beca3', 'single_choice', 'Aşağıdakı funksiya başlıqlarından hansı DÜZGÜNDÜR?', NULL, NULL, 'Default dəyəri olmayan parametrlər həmişə default dəyəri olanlardan əvvəl yazılmalıdır.', 1, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('cab325e3-6a25-4414-8652-22c7e53f5dc3', 'aa93b4c8-2aa5-4011-88fe-6365fdc6cf65', '`def hesabla(vergi=18, qiymet):`', false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('b4e5e208-1f62-4d41-8938-77897b351529', 'aa93b4c8-2aa5-4011-88fe-6365fdc6cf65', '`def hesabla(qiymet, vergi=18, endirim=0):`', true, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('de90fb43-a6e7-4b25-843a-c3aec01c5729', 'aa93b4c8-2aa5-4011-88fe-6365fdc6cf65', '`def hesabla(qiymet=100, say, endirim=0):`', false, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_questions (id, quiz_id, question_type, prompt, code_snippet, code_language, explanation, points, sort_order)
VALUES ('90cf1aba-21a9-4790-8595-646ffee42ad5', 'e9aa42a7-1d6a-4446-8fd5-bd8ab98beca3', 'single_choice', '`return a, b` ifadəsi əslində hansı məlumat növünü qaytarır?', NULL, NULL, 'Vergüllə ayrılmış `return a, b` ifadəsi `(a, b)` kortejini qaytarır.', 1, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('cae7ea13-f774-459a-8f99-cc8c81275fbd', '90cf1aba-21a9-4790-8595-646ffee42ad5', '`list` (siyahı)', false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('87e4d885-5faf-418e-8d1a-d7bfc35f808b', '90cf1aba-21a9-4790-8595-646ffee42ad5', '`dict` (lüğət)', false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('945eb447-58b6-4a7a-8901-5a93a8fd3990', '90cf1aba-21a9-4790-8595-646ffee42ad5', '`tuple` (kortej)', true, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quizzes (id, lesson_id, locale, title, description, passing_score_percent, max_attempts, status)
VALUES ('1d39fc12-99b4-4022-8b8f-aada5c07a075', 'dda1b341-54a6-431b-8114-6f301103d532', 'az', 'Dərs 6.3 üzrə qısa test', 'Scope, lambda və rekursiya biliklərini yoxla.', 70, NULL, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_questions (id, quiz_id, question_type, prompt, code_snippet, code_language, explanation, points, sort_order)
VALUES ('14d349e4-aac1-46cb-877e-4bfcc30e23a3', '1d39fc12-99b4-4022-8b8f-aada5c07a075', 'single_choice', 'Funksiyanın içində yaradılmış lokal dəyişənə funksiyadan çöldə müraciət etsək nə baş verər?', NULL, NULL, 'Lokal dəyişənlər funksiyanın icrası bitən kimi yaddaşdan silinir.', 1, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('4f384e5f-e552-42d5-878b-a75b5794c6b2', '14d349e4-aac1-46cb-877e-4bfcc30e23a3', '`NameError` xətası yaranar, çünki lokal dəyişən yalnız funksiya daxilində mövcuddur', true, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('fea6b766-1c0b-4c76-8331-9c8e4278c2d6', '14d349e4-aac1-46cb-877e-4bfcc30e23a3', 'Dəyişənin dəyəri çap olunar', false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('c79e7029-d8d1-4271-8a53-cc8b8fb8918d', '14d349e4-aac1-46cb-877e-4bfcc30e23a3', '`0` çap olunar', false, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_questions (id, quiz_id, question_type, prompt, code_snippet, code_language, explanation, points, sort_order)
VALUES ('e494142e-2fe3-4811-89aa-39ccf2657301', '1d39fc12-99b4-4022-8b8f-aada5c07a075', 'single_choice', '`(lambda x: x + 3)(7)` ifadəsinin nəticəsi nədir?', NULL, NULL, '`lambda x: x + 3` arqumentin üzərinə 3 gəlir: `7 + 3 = 10`.', 1, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('17a9fb79-62da-48f7-8473-1f9c78259f67', 'e494142e-2fe3-4811-89aa-39ccf2657301', '21', false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('de89e6e9-7627-499a-831c-242d8646e143', 'e494142e-2fe3-4811-89aa-39ccf2657301', '10', true, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('708086ae-aa45-491b-8e50-2882062626f4', 'e494142e-2fe3-4811-89aa-39ccf2657301', 'Xəta verir', false, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_questions (id, quiz_id, question_type, prompt, code_snippet, code_language, explanation, points, sort_order)
VALUES ('dde2c896-2662-4a89-8ca7-6b29ee5bcff9', '1d39fc12-99b4-4022-8b8f-aada5c07a075', 'single_choice', 'Rekursiv funksiyada baza halı (base case) nə üçündür?', NULL, NULL, 'Baza halı olmadan rekursiv funksiya heç vaxt dayanmaz.', 1, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('74b1a754-a724-40ed-8f62-87c2a7049cf2', 'dde2c896-2662-4a89-8ca7-6b29ee5bcff9', 'Funksiyanı daha sürətli etmək üçün', false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('4bf501ad-b7e8-4060-8f59-f273ed7f92b2', 'dde2c896-2662-4a89-8ca7-6b29ee5bcff9', 'Dəyişənləri qlobal etmək üçün', false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('4070fe9d-8216-482b-88a7-d5ea3b182b52', 'dde2c896-2662-4a89-8ca7-6b29ee5bcff9', 'Rekursiyanı dayandırmaq və sonsuz çağırışın (`RecursionError`) qarşısını almaq üçün', true, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quizzes (id, lesson_id, locale, title, description, passing_score_percent, max_attempts, status)
VALUES ('e3f0effc-c15c-4300-885a-5ef957ef56ea', '0939359d-2dc2-4c37-8c05-2c883e8ae159', 'az', 'Dərs 6.4 Layihə testi', 'Funksional dekompozisiya qaydalarını yoxla.', 70, NULL, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_questions (id, quiz_id, question_type, prompt, code_snippet, code_language, explanation, points, sort_order)
VALUES ('59fd18eb-a5a2-42ef-8afd-ca6b2954f177', 'e3f0effc-c15c-4300-885a-5ef957ef56ea', 'single_choice', '`endirim_faizi` funksiyasında `if vip:` nə üçün `elif vip:` kimi yazılmamalıdır?', NULL, NULL, '`elif` yazılsa birinci şərt (`mebleg >= 100`) doğru olduqda ikinci şərt heç yoxlanmaz və VIP müştəri 15% əvəzinə 10% alar.', 1, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('35166276-c8c9-486f-86e7-3488ee56f3cd', '59fd18eb-a5a2-42ef-8afd-ca6b2954f177', 'Çünki 100 AZN-dən çox alış edən VIP müştəri həm 10%, həm də əlavə 5% (cəmi 15%) endirim almalıdır', true, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('c1951584-3b3d-4550-8e55-0ddc695b7dc1', '59fd18eb-a5a2-42ef-8afd-ca6b2954f177', 'Python-da `elif` funksiyaların içində işləmir', false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('ab0cb7be-42ff-4343-8ad0-fedb6e125a74', '59fd18eb-a5a2-42ef-8afd-ca6b2954f177', '`elif` yalnız mətnlərlə işləyir', false, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_questions (id, quiz_id, question_type, prompt, code_snippet, code_language, explanation, points, sort_order)
VALUES ('0725adc2-8b9f-4332-89cc-b426e9f62032', 'e3f0effc-c15c-4300-885a-5ef957ef56ea', 'single_choice', 'Böyük proqramı kiçik funksiyalara bölməyin (dekompozisiyanın) əsas üstünlüyü nədir?', NULL, NULL, 'Kiçik, tək məsuliyyətli funksiyalar proqramın etibarlılığını və oxunaqlılığını qat-qat artırır.', 1, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('14b90c71-975d-4c88-8c7b-d2767948e193', '0725adc2-8b9f-4332-89cc-b426e9f62032', 'Kod daha çox sətir tutur', false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('34e81acc-8ff9-4dbf-82ed-c4be580a5228', '0725adc2-8b9f-4332-89cc-b426e9f62032', 'Hər funksiyanı ayrıca anlamaq, test etmək və təkrar istifadə etmək asanlaşır', true, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('e0df608a-f3ba-4744-8e12-87d8ac6f756c', '0725adc2-8b9f-4332-89cc-b426e9f62032', 'Dəyişənlərə ehtiyac qalmır', false, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quizzes (id, lesson_id, locale, title, description, passing_score_percent, max_attempts, status)
VALUES ('5a91dc1d-69d4-4b0c-8663-2cc6f49da9ef', 'f09bc33c-1378-4d4e-8207-a0a4a5d3e8b2', 'az', 'Dərs 7.1 üzrə qısa test', 'import, math, random və json biliklərini yoxla.', 70, NULL, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_questions (id, quiz_id, question_type, prompt, code_snippet, code_language, explanation, points, sort_order)
VALUES ('630b1f9a-f707-4e89-8f5c-17a4c45bc587', '5a91dc1d-69d4-4b0c-8663-2cc6f49da9ef', 'single_choice', '`math.ceil(4.1)` və `math.floor(4.9)` ifadələrinin nəticəsi uyğun olaraq nədir?', NULL, NULL, '`ceil` həmişə yuxarı tam ədədə (`5`), `floor` isə aşağı tam ədədə (`4`) yuvarlaqlaşdırır.', 1, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('531e5bfa-5a85-4321-8930-7f9a0697fda1', '630b1f9a-f707-4e89-8f5c-17a4c45bc587', '5 və 4', true, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('ca7356f9-d8fe-4057-86ce-5ac45ddc5abe', '630b1f9a-f707-4e89-8f5c-17a4c45bc587', '4 və 5', false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('1bf2197f-e82d-49eb-8714-83ea5199fe3c', '630b1f9a-f707-4e89-8f5c-17a4c45bc587', '4.0 və 4.0', false, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_questions (id, quiz_id, question_type, prompt, code_snippet, code_language, explanation, points, sort_order)
VALUES ('ebbd1853-1cf8-4baf-81e5-0d24c657c509', '5a91dc1d-69d4-4b0c-8663-2cc6f49da9ef', 'single_choice', '`random.randint(1, 6)` hansı ədədləri qaytara bilər?', NULL, NULL, '`range()`-dən fərqli olaraq `random.randint(a, b)` funksiyasında həm `a`, həm də `b` daxildir.', 1, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('3fdb2121-51b3-4d20-82ba-41f830f5600b', 'ebbd1853-1cf8-4baf-81e5-0d24c657c509', 'Yalnız 1, 2, 3, 4, 5 (6 daxil deyil)', false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('b5766141-f2ea-4da3-82e6-0631c2ba82ea', 'ebbd1853-1cf8-4baf-81e5-0d24c657c509', '1, 2, 3, 4, 5 və ya 6 (hər iki sərhəd daxildir)', true, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('ffdff17a-4734-444b-8711-b0be9311d6dc', 'ebbd1853-1cf8-4baf-81e5-0d24c657c509', '0-dan 5-ə qədər', false, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_questions (id, quiz_id, question_type, prompt, code_snippet, code_language, explanation, points, sort_order)
VALUES ('ceb2d204-c492-4bc0-8e02-85aac8e7c190', '5a91dc1d-69d4-4b0c-8663-2cc6f49da9ef', 'single_choice', 'JSON mətnini (`str`) Python lüğətinə (`dict`) çevirən funksiya hansıdır?', NULL, NULL, '`json.loads` ("load string") JSON mətnini Python obyektinə, `json.dumps` ("dump string") isə əksinə çevirir.', 1, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('d4c609ad-e020-4910-829b-1af3b492ba95', 'ceb2d204-c492-4bc0-8e02-85aac8e7c190', '`json.dumps(metn)`', false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('0bde3aec-65b3-4ebb-838a-391545882409', 'ceb2d204-c492-4bc0-8e02-85aac8e7c190', '`json.split(metn)`', false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('876e2fee-262d-4b6f-8488-2213a4a5a48c', 'ceb2d204-c492-4bc0-8e02-85aac8e7c190', '`json.loads(metn)`', true, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quizzes (id, lesson_id, locale, title, description, passing_score_percent, max_attempts, status)
VALUES ('007bfae1-08ec-415a-8f91-1479c4e468cd', 'd9953ab3-50c9-436b-8d9d-4058016a683f', 'az', 'Dərs 7.2 üzrə qısa test', 'Python quraşdırılması, PATH və modul qaydalarını yoxla.', 70, NULL, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_questions (id, quiz_id, question_type, prompt, code_snippet, code_language, explanation, points, sort_order)
VALUES ('59a3fe2c-8498-4a24-8f10-271d98e7ed0a', '007bfae1-08ec-415a-8f91-1479c4e468cd', 'single_choice', 'Windows-da Python quraşdırarkən "Add python.exe to PATH" seçimi nə üçündür?', NULL, NULL, 'PATH mühit dəyişəninə Python-un yolu əlavə olunduqda əməliyyat sistemi `python` əmrini tanıyır.', 1, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('621f30b8-07e9-4cb5-8bfa-4b2be8bc0590', '59a3fe2c-8498-4a24-8f10-271d98e7ed0a', 'Terminalda (PowerShell/CMD) istənilən qovluqdan `python` əmrini birbaşa işlətməyə imkan verir', true, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('09dfe516-d91c-4591-8dcb-0204eac8591a', '59a3fe2c-8498-4a24-8f10-271d98e7ed0a', 'Python-un internetə qoşulmasını bağlayır', false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('4b4c5b35-ae9e-4b08-8c45-646cf1a20692', '59a3fe2c-8498-4a24-8f10-271d98e7ed0a', 'Yalnız oyun kitabxanalarını yükləyir', false, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_questions (id, quiz_id, question_type, prompt, code_snippet, code_language, explanation, points, sort_order)
VALUES ('987d31e7-4e80-4f5a-8ceb-6c57683a10c8', '007bfae1-08ec-415a-8f91-1479c4e468cd', 'single_choice', 'Niyə öz Python faylını `random.py` adlandırmaq olmaz?', NULL, NULL, 'Python əvvəlcə cari qovluqdakı fayllara baxır; eyni adlı fayl standart modulu kölgələyir.', 1, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('e255b9d9-4342-4e86-8c9a-b2461279b365', '987d31e7-4e80-4f5a-8ceb-6c57683a10c8', 'Python 6 hərfdən uzun fayl adlarını qəbul etmir', false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('40872cb3-2a4d-48a7-82ec-ec112d44f6d4', '987d31e7-4e80-4f5a-8ceb-6c57683a10c8', 'Çünki `import random` yazanda Python standart kitabxananı yox, sənin `random.py` faylını yükləyəcək (kölgələmə)', true, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('1f2a125f-7992-4752-8ae6-18c739968df7', '987d31e7-4e80-4f5a-8ceb-6c57683a10c8', 'Windows bu adı silir', false, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_questions (id, quiz_id, question_type, prompt, code_snippet, code_language, explanation, points, sort_order)
VALUES ('ef8d7d34-2b69-4ab4-8e7e-1a57ad7d6137', '007bfae1-08ec-415a-8f91-1479c4e468cd', 'single_choice', '`if __name__ == "__main__":` bloku nə vaxt icra olunur?', NULL, NULL, 'Bu qoruyucu blok modulun test/icra kodunun `import` zamanı özbaşına işləməsinin qarşısını alır.', 1, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('05bf9534-1c47-41c8-8ed1-095d03fad59b', 'ef8d7d34-2b69-4ab4-8e7e-1a57ad7d6137', 'Yalnız fayl başqa fayla `import` edildikdə', false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('1f57839b-405f-4b59-820e-c01aa50c249e', 'ef8d7d34-2b69-4ab4-8e7e-1a57ad7d6137', 'Hər funksiya çağırılanda', false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('1ed0734c-d4c6-498e-8add-2465bcd0a421', 'ef8d7d34-2b69-4ab4-8e7e-1a57ad7d6137', 'Yalnız həmin `.py` faylı birbaşa əsas proqram kimi işə salındıqda (`import` ediləndə işləmir)', true, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quizzes (id, lesson_id, locale, title, description, passing_score_percent, max_attempts, status)
VALUES ('31eaf91b-85a9-4ed9-8bed-4235a60e5274', 'd80d93f2-7ac2-4b11-8b37-e53b6b97a721', 'az', 'Dərs 7.3 üzrə qısa test', 'Fayl rejimləri və with open() biliklərini yoxla.', 70, NULL, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_questions (id, quiz_id, question_type, prompt, code_snippet, code_language, explanation, points, sort_order)
VALUES ('eccf66cd-99f2-4af8-8e37-6eac4cb9ca7c', '31eaf91b-85a9-4ed9-8bed-4235a60e5274', 'single_choice', 'Mövcud faylın köhnə məzmununu silmədən sonuna yeni sətir əlavə etmək üçün hansı rejim seçilir?', NULL, NULL, '`"w"` mövcud faylın içini silir, `"a"` isə sonuna əlavə edir.', 1, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('e1e3acc6-0c62-449e-8b1a-78951fe52a97', 'eccf66cd-99f2-4af8-8e37-6eac4cb9ca7c', '`"a"` (append)', true, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('141663cb-aeee-4153-8188-6b768950ff71', 'eccf66cd-99f2-4af8-8e37-6eac4cb9ca7c', '`"w"` (write)', false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('5edf721c-37a7-4423-82b8-370d0643a4f1', 'eccf66cd-99f2-4af8-8e37-6eac4cb9ca7c', '`"r"` (read)', false, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_questions (id, quiz_id, question_type, prompt, code_snippet, code_language, explanation, points, sort_order)
VALUES ('05ac1689-c903-4243-87fc-89110e028288', '31eaf91b-85a9-4ed9-8bed-4235a60e5274', 'single_choice', '`with open(...) as f:` blokundan istifadə etməyin əsas üstünlüyü nədir?', NULL, NULL, '`with` kontekst meneceri fayl resursunun açıq qalmasının qarşısını alır.', 1, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('d84986aa-b8ce-4442-8bb1-f68379e3e11a', '05ac1689-c903-4243-87fc-89110e028288', 'Faylı 10 dəfə sürətli oxuyur', false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('4d5578ed-ce8d-41b6-8cd2-85c4b3dfdda4', '05ac1689-c903-4243-87fc-89110e028288', 'Blok bitdikdə (hətta xəta baş versə belə) faylı avtomatik bağlayır', true, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('1c800f9e-3990-4024-8083-1171a4d331b9', '05ac1689-c903-4243-87fc-89110e028288', '`encoding` yazmağa ehtiyac qalmır', false, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_questions (id, quiz_id, question_type, prompt, code_snippet, code_language, explanation, points, sort_order)
VALUES ('ab2a50ac-f9a9-48ce-82d7-e5788f825455', '31eaf91b-85a9-4ed9-8bed-4235a60e5274', 'single_choice', '`f.write("Salam")` ilə `print("Salam")` arasında yeni sətir baxımından nə fərq var?', NULL, NULL, 'Fayla ayrı sətirlər yazmaq üçün `"Salam\n"` şəklində `\n` əlavə edilməlidir.', 1, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('578e0f6f-53a1-4c03-83e6-5603511cb274', 'ab2a50ac-f9a9-48ce-82d7-e5788f825455', '`f.write()` iki boş sətir qoyur', false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('50753ac6-be4e-4441-8281-a14fec9fbbb8', 'ab2a50ac-f9a9-48ce-82d7-e5788f825455', 'Heç bir fərq yoxdur', false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('3c8faf1a-0ab5-4e73-8b59-8225f1084a24', 'ab2a50ac-f9a9-48ce-82d7-e5788f825455', '`f.write()` sonda avtomatik yeni sətir (`\n`) qoymur, onu özümüz yazmalıyıq', true, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quizzes (id, lesson_id, locale, title, description, passing_score_percent, max_attempts, status)
VALUES ('4ce5ef36-d76f-4c16-8ea5-d78d7b6eb1c4', '836541dc-2af9-405c-8cce-a08056293b66', 'az', 'Dərs 7.4 üzrə qısa test', 'try/except və xəta növləri üzrə biliklərini yoxla.', 70, NULL, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_questions (id, quiz_id, question_type, prompt, code_snippet, code_language, explanation, points, sort_order)
VALUES ('9b5007f4-43d0-4e1d-83c6-a8cc712b2e3d', '4ce5ef36-d76f-4c16-8ea5-d78d7b6eb1c4', 'single_choice', '`int("salam")` və `10 / 0` ifadələri uyğun olaraq hansı istisnaları (xətaları) qaldırır?', NULL, NULL, 'Formatı rəqəmə uyğun olmayan mətn `ValueError`, sıfıra bölmə isə `ZeroDivisionError` verir.', 1, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('b9fa632d-f93a-4401-8faf-0945ecea4410', '9b5007f4-43d0-4e1d-83c6-a8cc712b2e3d', '`ValueError` və `ZeroDivisionError`', true, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('2df41c47-f940-4da3-8178-c9099ead4728', '9b5007f4-43d0-4e1d-83c6-a8cc712b2e3d', '`SyntaxError` və `KeyError`', false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('3f3f6a5b-3146-4527-8d66-3e5336895149', '9b5007f4-43d0-4e1d-83c6-a8cc712b2e3d', '`TypeError` və `IndexError`', false, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_questions (id, quiz_id, question_type, prompt, code_snippet, code_language, explanation, points, sort_order)
VALUES ('716182f7-5a5e-4517-80a9-e6b4534d5d0c', '4ce5ef36-d76f-4c16-8ea5-d78d7b6eb1c4', 'single_choice', 'Proqram heç bir xəta mesajı vermədən işləyir, amma düsturda `+` yerinə `-` yazıldığı üçün səhv nəticə çıxarır. Bu hansı xəta növüdür?', NULL, NULL, 'Məntiq xətalarında Python qrammatik və ya icra problemi görmür; onları testlərlə və `print` izləməsi ilə tapırıq.', 1, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('851ec6df-98b4-4674-8bbb-edd7530a5df5', '716182f7-5a5e-4517-80a9-e6b4534d5d0c', 'Sintaksis xətası (`SyntaxError`)', false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('96ec8dd8-f03e-4bf4-8b8a-1178706f9e40', '716182f7-5a5e-4517-80a9-e6b4534d5d0c', 'Məntiq xətası (Logic bug)', true, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('04aaf528-b248-4367-8ccc-3b789cfea423', '716182f7-5a5e-4517-80a9-e6b4534d5d0c', 'İstisna (`Runtime Exception`)', false, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_questions (id, quiz_id, question_type, prompt, code_snippet, code_language, explanation, points, sort_order)
VALUES ('f7a82a48-7abe-42df-88da-17f5e05e31cb', '4ce5ef36-d76f-4c16-8ea5-d78d7b6eb1c4', 'single_choice', 'Niyə boş `except:` əvəzinə `except ValueError:` kimi konkret xəta adını yazmaq tövsiyə olunur?', NULL, NULL, 'Yalnız gözlədiyin və necə həll edəcəyini bildiyin xətanı tutmaq təmiz kod qaydasıdır.', 1, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('2a2222f0-c791-4418-880a-a14352baac73', 'f7a82a48-7abe-42df-88da-17f5e05e31cb', 'Python 3-də boş `except:` qadağandır', false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('b10e1973-8cd1-4e29-88a6-d29927ee03bb', 'f7a82a48-7abe-42df-88da-17f5e05e31cb', 'Konkret ad yazanda kod 2 dəfə az yaddaş tutur', false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('4bf3f5c8-fdf2-4c99-83b1-8188f06ca06f', 'f7a82a48-7abe-42df-88da-17f5e05e31cb', 'Çünki boş `except:` gözlənilməz digər xətaları da (məsələn dəyişən adında hərf səhvi olan `NameError`-u) gizlədib sazlamanı çətinləşdirir', true, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quizzes (id, lesson_id, locale, title, description, passing_score_percent, max_attempts, status)
VALUES ('007728e2-178e-4a1e-80c0-17ff8e48bd61', 'cc7ef8e3-7799-4b19-863e-bc37351d1ed7', 'az', 'Dərs 8.1 üzrə qısa test', 'Xətti və ikilik axtarış alqoritmlərini yoxla.', 70, NULL, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_questions (id, quiz_id, question_type, prompt, code_snippet, code_language, explanation, points, sort_order)
VALUES ('f5e9a0d1-cddc-426e-8471-7b28a99c2d35', '007728e2-178e-4a1e-80c0-17ff8e48bd61', 'single_choice', 'İkilik axtarış (Binary Search) alqoritminin düzgün işləməsi üçün hansı ilkin şərt MƏCBURİDİR?', NULL, NULL, 'Sıralı olmayan siyahıda ortadakı elementə baxıb hədəfin sağda və ya solda olduğuna qərar vermək mümkün deyil.', 1, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('7f3e958d-aa9e-4f3d-85d8-5f6196399afe', 'f5e9a0d1-cddc-426e-8471-7b28a99c2d35', 'Siyahı əvvəlcədən sıralanmış (məsələn artan sıra ilə) olmalıdır', true, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('7df03486-dfc3-432f-85c4-b5e882a0f30a', 'f5e9a0d1-cddc-426e-8471-7b28a99c2d35', 'Siyahıda yalnız cüt sayda element olmalıdır', false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('ea5b6b5e-ec96-49f5-8205-fc33bb9ba1f8', 'f5e9a0d1-cddc-426e-8471-7b28a99c2d35', 'Siyahıda mənfi ədəd olmamalıdır', false, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_questions (id, quiz_id, question_type, prompt, code_snippet, code_language, explanation, points, sort_order)
VALUES ('97be5175-2adf-4620-89ce-6256f16b9199', '007728e2-178e-4a1e-80c0-17ff8e48bd61', 'single_choice', '1024 elementli sıralı siyahıda ikilik axtarış ən pis halda təxminən neçə addım atır?', NULL, NULL, '$2^{10} = 1024$ olduğu üçün 10–11 yarıya bölmə kifayət edir.', 1, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('620510cc-10c1-48e2-8883-683b3bbef4e9', '97be5175-2adf-4620-89ce-6256f16b9199', '1024 addım', false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('91f2c9f6-889d-4772-869d-b2ea9ea0c77f', '97be5175-2adf-4620-89ce-6256f16b9199', 'Təxminən 10–11 addım (hər addımda siyahı yarıya bölündüyü üçün)', true, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('4757f4a0-d43d-46a5-8b9f-09459d23c851', '97be5175-2adf-4620-89ce-6256f16b9199', '512 addım', false, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quizzes (id, lesson_id, locale, title, description, passing_score_percent, max_attempts, status)
VALUES ('d1b909b2-01d4-41a2-8799-c6aab270ed28', 'af185990-e820-4be7-8bcd-d027d6f01b3a', 'az', 'Dərs 8.2 üzrə qısa test', 'class, object, __init__ və self anlayışlarını yoxla.', 70, NULL, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_questions (id, quiz_id, question_type, prompt, code_snippet, code_language, explanation, points, sort_order)
VALUES ('8289b792-1cfb-42f6-8b1e-40123659e3d2', 'd1b909b2-01d4-41a2-8799-c6aab270ed28', 'single_choice', 'Sinif (`class`) və Obyekt (`object`) arasındakı fərq nədir?', NULL, NULL, 'Bir sinifdən (`Telebe`) istənilən sayda müstəqil obyekt (`t1`, `t2`) yaratmaq olar.', 1, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('24ca1555-23f3-45e9-871b-4e282d7e3c11', '8289b792-1cfb-42f6-8b1e-40123659e3d2', 'Sinif ümumi qəlib/çertyojdur, obyekt isə həmin qəlib əsasında yaradılmış konkret nümunədir', true, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('8fb84247-b2b8-45f6-86db-58056511a6cc', '8289b792-1cfb-42f6-8b1e-40123659e3d2', 'Obyekt qəlibdir, sinif onun nümunəsidir', false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('22cb88df-109d-4a40-873e-b3d3efe4a598', '8289b792-1cfb-42f6-8b1e-40123659e3d2', 'İkisi də tamamilə eyni şeydir', false, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_questions (id, quiz_id, question_type, prompt, code_snippet, code_language, explanation, points, sort_order)
VALUES ('e4b443be-7173-470b-8fe8-0726c6d06af9', 'd1b909b2-01d4-41a2-8799-c6aab270ed28', 'single_choice', '`__init__` metodu nə vaxt işə düşür?', NULL, NULL, '`__init__` konstruktordur — obyekt yaddaşda yaranan kimi onun başlanğıc atributlarını qurur.', 1, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('fbde171f-9ee4-4cd3-856b-85bf49a28718', 'e4b443be-7173-470b-8fe8-0726c6d06af9', 'Proqram bağlananda', false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('05f1a973-907a-49cb-825c-80e69f496a61', 'e4b443be-7173-470b-8fe8-0726c6d06af9', 'Yeni obyekt yaradılan anda (`Telebe("Aysel")` çağırılanda) avtomatik olaraq', true, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('8a19bcfb-2845-44f4-80e9-aec5545a63b3', 'e4b443be-7173-470b-8fe8-0726c6d06af9', 'Yalnız `t.__init__()` əllə çağırılanda', false, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_questions (id, quiz_id, question_type, prompt, code_snippet, code_language, explanation, points, sort_order)
VALUES ('a12445bb-7bc7-4759-84ba-b150dd1673dc', 'd1b909b2-01d4-41a2-8799-c6aab270ed28', 'single_choice', 'Sinfin metodlarında birinci parametr olan `self` nəyi təmsil edir?', NULL, NULL, '`t1.salam()` çağırılanda `self` avtomatik `t1` obyektinə bərabər olur.', 1, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('0eabf257-55fe-48bc-8042-c0e5555cdd79', 'a12445bb-7bc7-4759-84ba-b150dd1673dc', 'Bütün proqramdakı qlobal dəyişənləri', false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('b3c008cc-e432-4578-849a-4915e4843983', 'a12445bb-7bc7-4759-84ba-b150dd1673dc', 'Sinfin adını mətn kimi', false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('fc42fcf9-c233-4dc3-8b9f-886ba934a01a', 'a12445bb-7bc7-4759-84ba-b150dd1673dc', 'Metodun üzərində çağırıldığı konkret obyektin özünü', true, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quizzes (id, lesson_id, locale, title, description, passing_score_percent, max_attempts, status)
VALUES ('8ddf2e37-c3b1-4f27-8fb3-a575a8bd25e6', 'f152ea55-eb86-41e8-810e-186b49715853', 'az', 'Dərs 8.3 üzrə qısa test', 'Kapsulyasiya, irsiyyət və polimorfizm biliklərini yoxla.', 70, NULL, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_questions (id, quiz_id, question_type, prompt, code_snippet, code_language, explanation, points, sort_order)
VALUES ('b52fd4cf-9966-4414-85ce-0cdec0b8a7ce', '8ddf2e37-c3b1-4f27-8fb3-a575a8bd25e6', 'single_choice', 'Alt-sinfin `__init__` metodunda ana sinfin konstruktorunu çağırmaq üçün hansı ifadə yazılır?', NULL, NULL, '`super()` ana sinfə müraciət qaytarır və `super().__init__(...)` ana atributları qurur.', 1, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('b4955d9c-2f2e-4add-8aec-938802cb61f6', 'b52fd4cf-9966-4414-85ce-0cdec0b8a7ce', '`super().__init__(...)`', true, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('64bf2c5f-a526-454f-8505-506d5cdf6443', 'b52fd4cf-9966-4414-85ce-0cdec0b8a7ce', '`self.parent(...)`', false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('84d0f3b1-da18-43fd-8ede-016968aa4fe7', 'b52fd4cf-9966-4414-85ce-0cdec0b8a7ce', '`base.init(...)`', false, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_questions (id, quiz_id, question_type, prompt, code_snippet, code_language, explanation, points, sort_order)
VALUES ('322f2d66-1a95-40f5-8f59-3d60be7731c3', '8ddf2e37-c3b1-4f27-8fb3-a575a8bd25e6', 'single_choice', '`print(obyekt)` çağırılanda obyektin ekranda necə mətn kimi görünəcəyini hansı xüsusi metod müəyyən edir?', NULL, NULL, '`__str__` metodu obyektin insan üçün oxunaqlı mətn təsvirini qaytarır.', 1, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('d6750a38-b1b3-4f6e-85e9-56bbe7dbfd9a', '322f2d66-1a95-40f5-8f59-3d60be7731c3', '`__init__(self)`', false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('138bcc26-61e7-4557-8a9d-43226aba7c82', '322f2d66-1a95-40f5-8f59-3d60be7731c3', '`__str__(self)` (geriyə `str` `return` etməlidir)', true, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('976f6581-340f-41f1-84ca-c414dc4648d2', '322f2d66-1a95-40f5-8f59-3d60be7731c3', '`__print__(self)`', false, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_questions (id, quiz_id, question_type, prompt, code_snippet, code_language, explanation, points, sort_order)
VALUES ('9225e3ed-2a3b-4067-8614-e63f96a1d9fa', '8ddf2e37-c3b1-4f27-8fb3-a575a8bd25e6', 'single_choice', 'Kapsulyasiyanın əsas məqsədi nədir?', NULL, NULL, 'Qoruyucu metodlar (`yatir`, `cek`) balansın mənfiyə düşməsi kimi qayda pozuntularının qarşısını alır.', 1, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('a3629ea0-f606-4704-8822-bd6cf22bfae0', '9225e3ed-2a3b-4067-8614-e63f96a1d9fa', 'Kodu şifrələyib gizlətmək', false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('16640c96-2441-4445-8467-562b39654990', '9225e3ed-2a3b-4067-8614-e63f96a1d9fa', 'Dövrləri sürətləndirmək', false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('ca72e5ca-8878-41c8-85ef-0ff09728be91', '9225e3ed-2a3b-4067-8614-e63f96a1d9fa', 'Obyektin daxili məlumatını (`_balans`) birbaşa korlanmaqdan qorumaq və dəyişiklikləri yalnız yoxlayıcı metodlar vasitəsilə aparmaq', true, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quizzes (id, lesson_id, locale, title, description, passing_score_percent, max_attempts, status)
VALUES ('480abb1a-485a-4fba-8fd5-5daad0d35f5f', 'f004b955-e99f-4ba7-8d0c-1d2e4ba808dd', 'az', 'Dərs 9.1 üzrə qısa test', 'Comprehension, enumerate və zip biliklərini yoxla.', 70, NULL, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_questions (id, quiz_id, question_type, prompt, code_snippet, code_language, explanation, points, sort_order)
VALUES ('8858d2ca-2140-4158-8683-f387bbc4bf7a', '480abb1a-485a-4fba-8fd5-5daad0d35f5f', 'single_choice', '`[x + 1 for x in [1, 2, 3] if x > 1]` ifadəsinin nəticəsi nədir?', NULL, NULL, '`x > 1` filtrindən `2` və `3` keçir, hər birinə `1` əlavə olunduqda `[3, 4]` alınır.', 1, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('92ba8a93-5eb2-43d9-89d1-a566f8140f58', '8858d2ca-2140-4158-8683-f387bbc4bf7a', '`[3, 4]`', true, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('7ffafece-ab3c-416a-8e7a-8c9373c964d5', '8858d2ca-2140-4158-8683-f387bbc4bf7a', '`[2, 3, 4]`', false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('6a1d52af-b8fb-4927-8bc4-7f96381e3ef0', '8858d2ca-2140-4158-8683-f387bbc4bf7a', '`[2, 3]`', false, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_questions (id, quiz_id, question_type, prompt, code_snippet, code_language, explanation, points, sort_order)
VALUES ('ce96e766-a8da-476e-85f7-76f07349895e', '480abb1a-485a-4fba-8fd5-5daad0d35f5f', 'single_choice', 'İki eyni uzunluqlu siyahının uyğun elementlərini cüt-cüt paralel gəzmək üçün hansı funksiya işlədilir?', NULL, NULL, '`zip` hər iki siyahıdan eyni indeksli elementləri kortej kimi birləşdirir.', 1, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('cb3a1676-3276-4d96-8ea2-d5cf4d646950', 'ce96e766-a8da-476e-85f7-76f07349895e', '`enumerate(siyahi1)`', false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('43e474f9-84f0-4bcb-8911-27e647127c2f', 'ce96e766-a8da-476e-85f7-76f07349895e', '`zip(siyahi1, siyahi2)`', true, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('ca5bf45e-386a-49e7-8de1-a912290a5600', 'ce96e766-a8da-476e-85f7-76f07349895e', '`range(siyahi1, siyahi2)`', false, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quizzes (id, lesson_id, locale, title, description, passing_score_percent, max_attempts, status)
VALUES ('398ab511-4106-49c9-8ef8-a1ec99be0735', '8f9724fb-4a5f-490e-8e91-e8e0200cda69', 'az', 'Dərs 9.2 Layihə testi', 'Kontakt menecerinin məntiqini yoxla.', 70, NULL, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_questions (id, quiz_id, question_type, prompt, code_snippet, code_language, explanation, points, sort_order)
VALUES ('b53c4b20-da56-4e92-8aa0-d7e18deffcda', '398ab511-4106-49c9-8ef8-a1ec99be0735', 'single_choice', '`kontaktlar` lüğətindəki bütün cütlükləri adların əlifba sırası ilə gəzmək üçün hansı ifadə doğrudur?', NULL, NULL, '`sorted(kontaktlar.items())` `(ad, nomre)` kortejlərini birinci elementə (ada) görə əlifba sırası ilə düzür.', 1, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('5416fe5d-b87c-432b-8b28-0a663f099944', 'b53c4b20-da56-4e92-8aa0-d7e18deffcda', '`for ad, nomre in sorted(kontaktlar.items()):`', true, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('d7b0f32c-fbd5-4b19-8c9e-b56e98ccc088', 'b53c4b20-da56-4e92-8aa0-d7e18deffcda', '`for ad, nomre in kontaktlar.sort():`', false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('61977872-8641-4a6b-8f8e-2db221698d6a', 'b53c4b20-da56-4e92-8aa0-d7e18deffcda', '`for ad in kontaktlar.values():`', false, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_questions (id, quiz_id, question_type, prompt, code_snippet, code_language, explanation, points, sort_order)
VALUES ('afb29a1c-e2b5-4a5e-8997-081d07200fa2', '398ab511-4106-49c9-8ef8-a1ec99be0735', 'single_choice', '`kontaktlar["Aysel"] = "055999"` əmri `"Aysel"` artıq kitabçada olduqda nə edir?', NULL, NULL, 'Lüğətdə açarlar unikaldır; mövcud açara mənimsətmə onun dəyərini yeniləyir.', 1, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('f5e07400-2431-48c3-8f90-5f67bd4a617f', 'afb29a1c-e2b5-4a5e-8997-081d07200fa2', '`KeyError` xətası verir', false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('10348c6b-c7f8-4458-8934-ebc96e099c2a', 'afb29a1c-e2b5-4a5e-8997-081d07200fa2', 'Yeni `"Aysel"` yaratmır, mövcud `"Aysel"` açarının nömrəsini `"055999"` olaraq yeniləyir', true, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('63bd278e-f890-4937-8cea-7f712c018fc6', 'afb29a1c-e2b5-4a5e-8997-081d07200fa2', 'İki ayrı `"Aysel"` saxlayır', false, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quizzes (id, lesson_id, locale, title, description, passing_score_percent, max_attempts, status)
VALUES ('5c6b4a88-6d51-4718-8ec4-38aebf5e502d', '72d3749e-1548-47eb-8db8-320acb242789', 'az', 'Dərs 9.3 Yekun Kurs Testi', 'Kurs boyu öyrənilən arxitektura prinsiplərini yoxla.', 70, NULL, 'published')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_questions (id, quiz_id, question_type, prompt, code_snippet, code_language, explanation, points, sort_order)
VALUES ('4bbab3b4-ff7c-492a-8059-6c77b2792b5e', '5c6b4a88-6d51-4718-8ec4-38aebf5e502d', 'single_choice', '`Telebe` sinfində `self.ballar = []` nə üçün sinfin yuxarısında yox, məhz `__init__(self, ...)` metodunun içində yazılmalıdır?', NULL, NULL, 'Sinif səviyyəsində yazılan dəyişəbilən siyahı bütün obyektlər arasında ortaq paylaşılır; `__init__` daxilində `self.ballar` isə hər obyektə ayrı siyahı verir.', 1, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('1dea20de-f849-4b54-8343-4f979b5b6969', '4bbab3b4-ff7c-492a-8059-6c77b2792b5e', 'Hər yaradılan tələbə obyektinin özünə aid müstəqil ballar siyahısı olması üçün', true, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('4d99151e-2fa7-46e0-83c8-b6537654daaa', '4bbab3b4-ff7c-492a-8059-6c77b2792b5e', 'Python sinfin yuxarısında siyahı yazmağa icazə vermir', false, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('9f29ecee-0174-4dbe-8103-208db246f633', '4bbab3b4-ff7c-492a-8059-6c77b2792b5e', '`__init__` içində yazanda siyahı dəyişməz (`tuple`) olur', false, 3)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_questions (id, quiz_id, question_type, prompt, code_snippet, code_language, explanation, points, sort_order)
VALUES ('1ae8aa78-2bf4-4e20-841b-1eb126582364', '5c6b4a88-6d51-4718-8ec4-38aebf5e502d', 'single_choice', 'İstifadəçidən gələn məlumatları emal edən real sistemdə `try / except` və aralıq (`0 <= bal <= 100`) yoxlaması nəyi təmin edir?', NULL, NULL, 'Müdafiəli proqramlaşdırma (defensive programming) həm icra xətalarını (`ValueError`), həm də məntiqi sərhədləri yoxlayır.', 1, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('6971c256-7e09-4867-827c-d3b2e24da01b', '1ae8aa78-2bf4-4e20-841b-1eb126582364', 'Kodun rəngli görünməsini', false, 1)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('ae9d2589-5188-4744-85f9-2fb95935f08f', '1ae8aa78-2bf4-4e20-841b-1eb126582364', 'Yanlış və ya korlanmış giriş sətirləri gəldikdə proqramın çökməməsini və hesabatın doğruluğunun qorunmasını', true, 2)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.quiz_question_options (id, question_id, option_text, is_correct, sort_order)
VALUES ('9db276dd-fe24-4382-8be3-82ae813681ab', '1ae8aa78-2bf4-4e20-841b-1eb126582364', 'Faylın həcminin kiçilməsini', false, 3)
ON CONFLICT (id) DO NOTHING;

-- 6. Ordered Lesson Content Blocks
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('61000000-0000-4000-8000-000000000101', '30000000-0000-4000-8000-000000000001', 'az', 'heading', 1, NULL, '{"level":2,"text":"Proqramlaşdırma əslində nə deməkdir?"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('61000000-0000-4000-8000-000000000102', '30000000-0000-4000-8000-000000000001', 'az', 'paragraph', 2, 'Niyə bu mövzunu öyrənirik?', '{"text":"Çox insan proqramlaşdırmanı ekran boyu sürətlə axan qəribə yaşıl rəqəmlər kimi təsəvvür edir. Əslində isə proqramlaşdırma çox sadə bir bacarıqdır: kompüterə bir işi hansı ardıcıllıqla görməli olduğunu aydın dildə izah etmək.","objectives":["Proqramın nə olduğunu öz sözlərinlə izah edə bilmək","Alqoritm, kod və proqramlaşdırma dili sözlərinin mənasını bilmək","Təlimatların ardıcıllığının nəticəni dəyişdiyini görmək"],"prerequisites":["Heç bir əvvəlki bilik tələb olunmur"]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('61000000-0000-4000-8000-000000000103', '30000000-0000-4000-8000-000000000001', 'az', 'example', 3, 'Gündəlik Həyatdan Analogiya: Çay Dəmləmək', '{"scenario":"Təsəvvür edin ki, heç vaxt çay dəmləməmiş bir robot dostunuz var. Ona sadəcə \"çay gətir\" desəniz, nə edəcəyini bilməyəcək. Amma addımları sırayla yazsanız: 1) Çaydana su tök. 2) Suyu qaynat. 3) Dəmliyə çay əlavə et. 4) 5 dəqiqə gözlə. 5) Stəkana süz. Bax bu ardıcıl təlimat siyahısı proqramdır!","walkthrough":"Kompüter çox sürətlidir — saniyədə milyardlarla əməliyyat edə bilir. Amma özü təxmin etmir; yalnız sizin yazdığınız addımları dəqiqliklə icra edir."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('976ce403-1647-44c4-89bd-74994d6f85bd', '30000000-0000-4000-8000-000000000001', 'az', 'note', 4, 'Yeni sözlərin sadə lüğəti', '{"text":"**Alqoritm** — məsələni həll etmək üçün addım-addım plan (məsələn, çay resepti).\n**Proqram** — alqoritmin kompüterə başa düşülən şəkildə yazılmış forması.\n**Kod** — proqramın yazılmış mətni.\n**Proqramlaşdırma dili** — kompüterə təlimat yazmaq üçün qaydalar toplusu. Python belə bir dildir.\n**İnterpreter (tərcüməçi)** — Python kodunu oxuyub kompüterin icra edə biləcəyi əmrlərə çevirən proqramdır. Python-u kompüterə quraşdıranda interpreter də onunla gəlir."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('61000000-0000-4000-8000-000000000104', '30000000-0000-4000-8000-000000000001', 'az', 'heading', 5, NULL, '{"level":2,"text":"Niyə məhz Python dilindən başlayırıq?"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('61000000-0000-4000-8000-000000000105', '30000000-0000-4000-8000-000000000001', 'az', 'paragraph', 6, NULL, '{"text":"Kompüterlə danışmaq üçün xüsusi dillər — proqramlaşdırma dilləri yaradılıb. Python dünyada yeni başlayanların ən çox sevdiyi dildir, çünki yazısı insan dilinə çox yaxındır. Eyni zamanda Python sadəcə \"öyrənmə dili\" deyil: veb saytlar, məlumat analitikası, avtomatlaşdırma və süni intellekt sistemləri bu dillə qurulur."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('61000000-0000-4000-8000-000000000106', '30000000-0000-4000-8000-000000000001', 'az', 'code', 7, 'İlk Python nümunəsinə baxaq', '{"language":"python","filename":"tanisliq.py","code":"print(\"Xoş gəldin!\")\nprint(\"Bu mənim ilk Python dərsimdir.\")","expected_output":"Xoş gəldin!\nBu mənim ilk Python dərsimdir."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('61000000-0000-4000-8000-000000000107', '30000000-0000-4000-8000-000000000001', 'az', 'explanation', 8, 'Bu 2 sətir necə oxunur?', '{"text":"Python kodu həmişə yuxarıdan aşağıya doğru, sətirbəsətir icra edir:","steps":[{"line":1,"note":"1-ci sətirdə `print` əmri ekrana \"Xoş gəldin!\" yazısını çıxarır."},{"line":2,"note":"1-ci sətir bitdikdən sonra 2-ci sətir işləyir və növbəti cümləni aşağı sətirdə göstərir."}]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('90b10f02-10c9-44e2-828f-e78d4678a0b2', '30000000-0000-4000-8000-000000000001', 'az', 'code', 9, 'Ardıcıllıq nəticəni dəyişir', '{"language":"python","filename":"ardicilliq.py","code":"print(\"1) Çaydana su tök\")\nprint(\"2) Suyu qaynat\")\nprint(\"3) Çayı dəmlə\")","expected_output":"1) Çaydana su tök\n2) Suyu qaynat\n3) Çayı dəmlə"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('0d226249-4aba-43ae-8af9-f4c6bec9b9cd', '30000000-0000-4000-8000-000000000001', 'az', 'note', 10, 'Sıranın əhəmiyyəti', '{"text":"Python bu üç sətri yuxarıdan aşağı, yazıldığı ardıcıllıqla icra edir. Əgər 2-ci və 3-cü sətrin yerini dəyişsəniz, ekranda da sıra dəyişəcək — kompüter \"axı çay qaynadılmamış dəmlənməz\" deyə düşünmür. Ardıcıllığı düzgün qurmaq sizin işinizdir."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('61000000-0000-4000-8000-000000000108', '30000000-0000-4000-8000-000000000001', 'az', 'warning', 11, 'Yanlış təsəvvürdən uzaq olun', '{"text":"Proqramlaşdırmanı öyrənmək üçün riyaziyyat dahisi olmaq və ya bütün əmrləri əzbərləmək lazım deyil. Əsas məqsəd məntiqi addım-addım qurmaq və praktika etməkdir. Peşəkar proqramçılar belə tez-tez xəta edir və oxuyaraq düzəldirlər."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('23f6727d-5665-4137-8b66-354cd5261d72', '30000000-0000-4000-8000-000000000001', 'az', 'explanation', 12, 'Çətinlik: Öz alqoritmini yaz (kod yazmadan)', '{"text":"Kağız və qələm götür. \"Dişləri fırçalamaq\" üçün robota təlimat yaz. Robot heç nəyi təxmin etmir: fırçanın harada olduğunu, pastanı necə açacağını da sən yazmalısan. Ən azı 6 addım yaz. Sonra özündən soruş: hər hansı addımı atlasam, robot nə edər?","reveal_title":"Əvvəlcə özün cəhd et — Nümunə alqoritmi göstər","reveal_explanation":"Nümunə: 1) Fırçanı götür. 2) Pasta tubunun qapağını aç. 3) Fırçaya noxud boyda pasta sıx. 4) Qapağı bağla. 5) Fırçanı 2 dəqiqə dişlərində hərəkət etdir. 6) Ağzı su ilə yaxala. 7) Fırçanı yerinə qoy.\n\nNiyə bu vacibdir? 2-ci addımı atlasan, 3-cü addımda robot pasta çıxarmağa çalışıb uğursuz olacaq. Proqramlaşdırmada da bir addımı unutmaq nəticəni pozur. Yaxşı proqramçı əvvəl məsələni addımlara bölür, sonra kod yazır."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('61000000-0000-4000-8000-000000000109', '30000000-0000-4000-8000-000000000001', 'az', 'quiz', 13, 'Anlayış yoxlaması', '{"display_mode":"inline"}'::jsonb, NULL, '50000000-0000-4000-8000-000000000011', true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('61000000-0000-4000-8000-000000000110', '30000000-0000-4000-8000-000000000001', 'az', 'summary', 14, 'Dərs 1.1 Xülasəsi', '{"key_takeaways":["Proqram kompüterə verilən addım-addım dəqiq təlimatlar siyahısıdır.","Python həm sıfırdan öyrənmək üçün ən sadə, həm də real layihələrdə ən güclü dillərdən biridir.","Python kodları yuxarıdan aşağıya doğru ardıcıl icra edir."],"next_step_hint":"Növbəti dərsdə ilk Python kodunuzu özünüz yazacaq və işə salacaqsınız!"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('61000000-0000-4000-8000-000000000111', '30000000-0000-4000-8000-000000000002', 'az', 'heading', 1, NULL, '{"level":2,"text":"print() əmri niyə lazımdır?"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('61000000-0000-4000-8000-000000000112', '30000000-0000-4000-8000-000000000002', 'az', 'paragraph', 2, 'Niyə bu mövzunu öyrənirik?', '{"text":"Bir proqram yazdıqda onun nə etdiyini, hansı nəticəni hesabladığını görmək istəyirik. Bunun üçün Python-da ən ilk öyrənəcəyimiz əmr `print()` funksiyasıdır. İngiliscədən tərcümədə \"çap et\" deməkdir — yəni mötərizənin içində nə yazsanız, onu ekranda göstərir.","objectives":["`print()` ilə mətni ekrana çıxarmaq","Dırnaq işarələrinin nə üçün lazım olduğunu izah etmək","Şərh (`#`) yazmaq və nə üçün lazım olduğunu bilmək","Ən çox rast gəlinən 3 xətanı tanımaq və düzəltmək"],"prerequisites":["Dərs 1.1: proqramın addım-addım təlimat olduğunu bilmək"]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('61000000-0000-4000-8000-000000000113', '30000000-0000-4000-8000-000000000002', 'az', 'code', 3, 'İlk real kodumuz', '{"language":"python","filename":"salam.py","code":"print(\"Salam, Kodera!\")\nprint(\"Mən bu gün kod yazmağa başladım.\")","expected_output":"Salam, Kodera!\nMən bu gün kod yazmağa başladım."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('61000000-0000-4000-8000-000000000114', '30000000-0000-4000-8000-000000000002', 'az', 'explanation', 4, 'Hər detalın mənası', '{"text":"İlk baxışda kiçik görünən simvolların Python-da dəqiq vəzifəsi var:","steps":[{"line":1,"note":"`print` — kiçik hərflərlə yazılan funksiyanın adıdır."},{"line":2,"note":"`(...)` — mötərizələr funksiyaya nəyi göstərməli olduğunu ötürür."},{"line":3,"note":"`\"Salam, Kodera!\"` — qoşa dırnaq işarələri kompüterə deyir ki, içindəki adi mətndir."}]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('61000000-0000-4000-8000-000000000115', '30000000-0000-4000-8000-000000000002', 'az', 'example', 5, 'Real Nümunə: Kafe Menyusu Çapı', '{"scenario":"Kiçik bir kafenin menyusunu ekrana səliqəli çıxarmaq istəyirik:","language":"python","code":"print(\"=== KODERA KAFE ===\")\nprint(\"1. Çay - 2 AZN\")\nprint(\"2. Qəhvə - 4 AZN\")","expected_output":"=== KODERA KAFE ===\n1. Çay - 2 AZN\n2. Qəhvə - 4 AZN","walkthrough":"Hər `print()` əmri yeni sətirdən başlayır, buna görə menyu səliqəli alt-alta görünür."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('640e193c-8b1d-45dc-80ba-47d1d6d39803', '30000000-0000-4000-8000-000000000002', 'az', 'code', 6, 'Bir print() ilə bir neçə dəyər və boş sətir', '{"language":"python","filename":"bir_neche_deyer.py","code":"print(\"Çay\", 2, \"AZN\")\nprint(\"Birinci hissə\")\nprint()\nprint(\"İkinci hissə\")","expected_output":"Çay 2 AZN\nBirinci hissə\n\nİkinci hissə"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('afe6fd9d-b72b-45f2-8156-88b3f32ae48e', '30000000-0000-4000-8000-000000000002', 'az', 'note', 7, 'Vergül və boş print() nə edir?', '{"text":"Mötərizənin içində dəyərləri vergüllə ayırsaq, `print()` onları ekranda aralarına bir boşluq qoyaraq çıxarır. Ədədi dırnaq içinə almaq lazım deyil (`2`), mətn isə dırnaq tələb edir. İçi boş `print()` heç nə yazmır, sadəcə boş sətir buraxır. Qeyd: `print` əslində funksiyadır — mötərizədə ona ötürülən dəyərlərlə iş görən hazır kod parçasıdır. Funksiyaları sonrakı modullarda özümüz də yaradacağıq."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('61000000-0000-4000-8000-000000000116', '30000000-0000-4000-8000-000000000002', 'az', 'note', 8, 'Şərhlər (#) nə üçündür?', '{"text":"Kodun içində `#` işarəsi ilə başlayan sətirləri Python icra etmir. Bunlar özümüz və ya başqaları üçün yazdığımız qeydlərdir (şərhlər / comments)."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('860e001b-f782-4ebf-868a-ebab4e3e10dd', '30000000-0000-4000-8000-000000000002', 'az', 'code', 9, 'Şərh nümunəsi', '{"language":"python","filename":"sherh.py","code":"# Bu sətir yalnız insan üçündür, Python onu oxumur\nprint(\"Salam\")  # sətrin sonunda da şərh yazmaq olar","expected_output":"Salam"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('61000000-0000-4000-8000-000000000117', '30000000-0000-4000-8000-000000000002', 'az', 'warning', 10, 'Başlanğıcda ən çox edilən xətalar: böyük hərf və dırnaq', '{"text":"Birinci xəta: `Print(\"Salam\")` — Python böyük və kiçik hərfi fərqləndirir, `Print` ilə `print` iki fərqli addır. İkinci xəta: `print(Salam)` — dırnaq yoxdur. Python `Salam` sözünü mətn kimi yox, dəyişən adı kimi axtarır. Hər iki halda Python `NameError` verir. Üçüncü xəta isə dırnağı açıb bağlamağı unutmaqdır (`SyntaxError`).","common_mistake":"Print(\"Salam\")","expected_error":"NameError","why_it_happens":"Python `Print` adlı heç bir əmr tanımır, çünki əmrin adı kiçik hərflə `print` yazılır. Python böyük və kiçik hərfləri fərqli simvol sayır.","corrected_code":"print(\"Salam\")"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('f708470c-7e4b-4094-8d2e-0fa3823d86d9', '30000000-0000-4000-8000-000000000002', 'az', 'warning', 11, 'Dırnaqsız yazı: print(Salam)', '{"text":"Mətni dırnaqsız yazsanız Python onu dəyişən adı sanır. Biz dəyişənləri növbəti dərsdə öyrənəcəyik, amma indi qaydanı bilin: mətn həmişə dırnaq içində olmalıdır.","common_mistake":"print(Salam)","expected_error":"NameError","why_it_happens":"Python `Salam` sözünü dəyişən adı kimi axtarır, amma belə ad yaradılmayıb.","corrected_code":"print(\"Salam\")"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('61000000-0000-4000-8000-000000000118', '30000000-0000-4000-8000-000000000002', 'az', 'exercise', 12, 'Özün sına: İlk Python proqramın', '{"display_mode":"inline"}'::jsonb, '40000000-0000-4000-8000-000000000001', NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('fcebf34b-67bd-4caf-82f8-d955d46f562b', '30000000-0000-4000-8000-000000000002', 'az', 'explanation', 13, 'Çətinlik: Vizit kartı', '{"text":"Yalnız `print()` istifadə edərək ekrana aşağıdakı 4 sətri çıxar (3-cü sətir boşdur):\n\nAd: Aysel\nŞəhər: Bakı\n(boş sətir)\nPython öyrənirəm\n\nİpucu: boş sətir üçün hansı əmri öyrəndik?","language":"python","reveal_title":"Əvvəlcə özün cəhd et — Nümunə həlli göstər","reveal_code":"print(\"Ad: Aysel\")\nprint(\"Şəhər: Bakı\")\nprint()\nprint(\"Python öyrənirəm\")","reveal_explanation":"Hər `print()` bir sətir yazır. İçi boş `print()` boş sətir buraxır. Yoxlayın: ad və şəhər sətirlərində `:` işarəsindən sonra bir boşluq olmalıdır."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('61000000-0000-4000-8000-000000000119', '30000000-0000-4000-8000-000000000002', 'az', 'quiz', 14, 'Bilik yoxlaması', '{"display_mode":"inline"}'::jsonb, NULL, '50000000-0000-4000-8000-000000000001', true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('61000000-0000-4000-8000-000000000120', '30000000-0000-4000-8000-000000000002', 'az', 'summary', 15, 'Dərs 1.2 Xülasəsi', '{"key_takeaways":["`print(\"...\")` əmri mətni ekrana çıxarır.","Mətnlər mütləq qoşa (`\"...\"`) və ya tək (`''...''`) dırnaq içində olmalıdır.","Python böyük və kiçik hərfləri fərqli qəbul edir (`print` düzgündür, `Print` səhvdir)."],"next_step_hint":"Növbəti dərsdə məlumatları yadda saxlamağı — Dəyişənləri öyrənəcəyik."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('61000000-0000-4000-8000-000000000121', '30000000-0000-4000-8000-000000000003', 'az', 'heading', 1, NULL, '{"level":2,"text":"Dəyişənlər niyə lazımdır?"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('61000000-0000-4000-8000-000000000122', '30000000-0000-4000-8000-000000000003', 'az', 'paragraph', 2, 'Niyə bu mövzunu öyrənirik?', '{"text":"Təsəvvür edin ki, bir proqramda tələbənin adını 10 fərqli yerdə ekrana çıxarmalısınız. Hər dəfə `\"Aysel\"` sözünü əl ilə yazsanız, sabah ad `\"Leyla\"` olduqda 10 yerin hamısını tək-tək dəyişməli olacaqsınız. Proqramlaşdırmada belə məlumatları bir yerdə yadda saxlamaq üçün **dəyişənlər (variables)** istifadə olunur.","objectives":["Dəyişənin nə olduğunu və nə üçün lazım olduğunu izah etmək","`=` ilə dəyişən yaratmaq və dəyərini dəyişmək","Düzgün dəyişən adı seçmək","`NameError` xətasının səbəbini tapmaq"],"prerequisites":["Dərs 1.2: `print()` və dırnaq qaydası"]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('61000000-0000-4000-8000-000000000123', '30000000-0000-4000-8000-000000000003', 'az', 'note', 3, 'Sadə analogiya: Etiketli qutu (və onun məhdudiyyəti)', '{"text":"Dəyişəni üzərində adı yazılmış bir qutu kimi düşünün. Qutunun üzərinə `ad` yazırıq və içinə `\"Aysel\"` qoyuruq. Sonra nə vaxt `ad` desək, Python həmin qutunu açır və içindəki `\"Aysel\"` dəyərini gətirir.\n\nDiqqət: bu sadələşdirilmiş analogiyadır. Texniki baxımdan Python-da dəyər yaddaşda ayrıca yaradılır, dəyişən adı isə ona yönələn etiketdir. `=` işarəsi dəyəri \"köçürmür\" — adı həmin dəyərə bağlayır. Bu fərq `y = x` yazdıqda nəyin baş verdiyini başa düşmək üçün vacibdir (aşağıdakı nümunəyə baxın)."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('61000000-0000-4000-8000-000000000124', '30000000-0000-4000-8000-000000000003', 'az', 'code', 4, 'Dəyişən yaratmaq və istifadə etmək', '{"language":"python","filename":"deyisenler.py","code":"ad = \"Aysel\"\nyas = 19\nprint(\"Tələbə:\", ad)\nprint(\"Yaş:\", yas)","expected_output":"Tələbə: Aysel\nYaş: 19"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('61000000-0000-4000-8000-000000000125', '30000000-0000-4000-8000-000000000003', 'az', 'explanation', 5, 'Sətirbəsətir izah', '{"text":"Burada `=` işarəsi riyaziyyatdakı \"bərabərdir\" deyil, \"sağdakı dəyəri soldakı qutuya qoy\" deməkdir:","steps":[{"line":1,"note":"`ad` adlı dəyişən yaradılır və içinə `\"Aysel\"` mətni yazılır."},{"line":2,"note":"`yas` adlı dəyişən yaradılır və içinə `19` ədədi yazılır (rəqəm dırnaqsız yazılır!)."},{"line":3,"note":"`print(\"Tələbə:\", ad)` — diqqət edin, `ad` sözünü dırnaqsız yazırıq ki, Python qutunun içindəki dəyəri göstərsin!"},{"line":4,"note":"Eyni qaydada `yas` dəyişəninin dəyəri (`19`) çap olunur."}]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('61000000-0000-4000-8000-000000000126', '30000000-0000-4000-8000-000000000003', 'az', 'example', 6, 'Dəyişənin dəyərini yeniləmək', '{"scenario":"Oyun oynayarkən xalınız əvvəl 0 olur, sonra 10 xal qazanırsınız:","language":"python","code":"xal = 0\nprint(\"Başlanğıc xal:\", xal)\nxal = 10\nprint(\"Yeni xal:\", xal)","expected_output":"Başlanğıc xal: 0\nYeni xal: 10","walkthrough":"Adının \"dəyişən\" olmasının səbəbi də budur — proqram işlədikcə qutunun içindəki dəyər dəyişə bilər."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('ef4275b9-1dab-497b-852a-3e1e51bda488', '30000000-0000-4000-8000-000000000003', 'az', 'code', 7, 'Bir dəyişəndən digərinə: y = x nə edir?', '{"language":"python","filename":"ikinci_deyisen.py","code":"x = 5\ny = x\nx = 7\nprint(x, y)","expected_output":"7 5"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('e685aa1a-f778-4a1e-8c11-6b4e3e346dfb', '30000000-0000-4000-8000-000000000003', 'az', 'explanation', 8, 'Bu kod addım-addım necə işləyir?', '{"text":"Nəticə `7 5` çıxdı. Çoxları `7 7` gözləyir. Səbəbi addımlarda görək:","steps":[{"line":1,"note":"`x` adı `5` dəyərinə bağlanır."},{"line":2,"note":"`y = x` — `y` adı da `x`-in hazırda göstərdiyi dəyərə (`5`) bağlanır. Bu, \"y həmişə x-i izləsin\" demək deyil."},{"line":3,"note":"`x` indi `7` dəyərinə bağlanır. `y` isə dəyişmir, hələ də `5`-dir."},{"line":4,"note":"`print(x, y)` — `7 5` yazır."}]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('61000000-0000-4000-8000-000000000127', '30000000-0000-4000-8000-000000000003', 'az', 'warning', 9, 'Dəyişən adlandırma qaydaları və tez-tez edilən xətalar', '{"text":"Dəyişən adı hərf və ya `_` ilə başlamalıdır; içində boşluq olmamalıdır; mənalı adlar seçin (`x` yerinə `qiymet`). Həmçinin `print(\"ad\")` yazsanız, qutunun içi yox, elə \"ad\" sözünün özü çıxar!","common_mistake":"1ci_ad = \"Ali\"","expected_error":"SyntaxError","why_it_happens":"Python dəyişən adının rəqəmlə başlamasına icazə vermir, çünki rəqəmlə başlayan yazını ədəd kimi oxumağa çalışır. Boşluq da qadağandır: `telebe adi` iki ayrı söz kimi oxunur.","corrected_code":"ilk_ad = \"Ali\"\ntelebe_adi = \"Ali\"\nprint(ilk_ad, telebe_adi)"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('a74496ea-19d4-48b1-8a12-9833d12c89e3', '30000000-0000-4000-8000-000000000003', 'az', 'warning', 10, 'Dəyişəni yaratmamışdan istifadə etmək', '{"text":"Python kodu yuxarıdan aşağı oxuyur. Dəyişən yaradılmamışdan əvvəl istifadə edilsə `NameError` verir.","common_mistake":"print(sayi)\nsayi = 5","expected_error":"NameError","why_it_happens":"`print(sayi)` icra olunanda Python hələ `sayi = 5` sətrinə çatmayıb, ona görə `sayi` adını tanımır.","corrected_code":"sayi = 5\nprint(sayi)"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('cb032a0e-7c64-4ba2-881a-c40deab0272b', '30000000-0000-4000-8000-000000000003', 'az', 'warning', 11, 'Böyük və kiçik hərf fərqi: ad ≠ Ad', '{"text":"`ad` və `Ad` Python üçün iki fərqli dəyişən adıdır.","common_mistake":"ad = \"Aysel\"\nprint(Ad)","expected_error":"NameError","why_it_happens":"Python böyük və kiçik hərfləri fərqləndirir. `Ad` adlı dəyişən heç vaxt yaradılmayıb.","corrected_code":"ad = \"Aysel\"\nprint(ad)"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('61000000-0000-4000-8000-000000000128', '30000000-0000-4000-8000-000000000003', 'az', 'exercise', 12, 'Özün sına: Tələbə kartı', '{"display_mode":"inline"}'::jsonb, '40000000-0000-4000-8000-000000000002', NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('2e4b174b-45fc-4ca3-819a-3aaef30b3ec4', '30000000-0000-4000-8000-000000000003', 'az', 'explanation', 13, 'Çətinlik: İki dəyişənin yerini dəyiş', '{"text":"`a = 3` və `b = 7` verilib. Elə kod yaz ki, sonunda `a` içində `7`, `b` içində `3` olsun və `print(a, b)` ekrana `7 3` çıxarsın. Şərt: yalnız `=` və əlavə dəyişənlərdən istifadə et. İpucu: iki stəkanın içindəkilərini dəyişmək üçün üçüncü boş stəkan lazım olar.","language":"python","reveal_title":"Əvvəlcə özün cəhd et — Nümunə həlli göstər","reveal_code":"a = 3\nb = 7\nmuveqqeti = a\na = b\nb = muveqqeti\nprint(a, b)","reveal_explanation":"Əgər birbaşa `a = b` yazsaq, `a`-nın köhnə dəyəri (3) itər — `a` artıq `7`-ə bağlıdır və `b = a` yazsaq `b` də 7 olar. Ona görə köhnə dəyəri əvvəlcə `muveqqeti` dəyişəninə saxlayırıq. Addımlar: (1) `muveqqeti` = 3. (2) `a` = 7. (3) `b` = `muveqqeti` = 3. Nəticə: `7 3`."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('61000000-0000-4000-8000-000000000129', '30000000-0000-4000-8000-000000000003', 'az', 'quiz', 14, 'Bilik yoxlaması', '{"display_mode":"inline"}'::jsonb, NULL, '50000000-0000-4000-8000-000000000013', true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('61000000-0000-4000-8000-000000000130', '30000000-0000-4000-8000-000000000003', 'az', 'summary', 15, 'Dərs 1.3 Xülasəsi', '{"key_takeaways":["Dəyişən məlumatı adlandıraraq yadda saxlayan etiketli qutudur.","`=` operatoru sağdakı dəyəri soldakı dəyişənə mənimsədir.","Dəyişən adlarında boşluq əvəzinə alt xətt (`_`) istifadə edin (`telebe_adi`)."],"next_step_hint":"Modul 1-in son dərsində mətn və ədədlər arasındakı vacib fərqi öyrənəcəyik."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('61000000-0000-4000-8000-000000000131', '30000000-0000-4000-8000-000000000004', 'az', 'heading', 1, NULL, '{"level":2,"text":"Məlumat növləri niyə önəmlidir?"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('61000000-0000-4000-8000-000000000132', '30000000-0000-4000-8000-000000000004', 'az', 'paragraph', 2, 'Niyə bu mövzunu öyrənirik?', '{"text":"Kompüter üçün `\"5\"` (dırnaq içindəki beş) ilə `5` (həqiqi rəqəm beş) tamamilə fərqli şeylərdir. Birincisi sadəcə mətn simvoludur — onunla vurma və ya bölmə etmək olmaz. İkincisi isə riyazi ədəddir. Buna görə Python hər məlumatın **növünü (data type)** yadda saxlayır.","objectives":["`str`, `int` və `float` növlərini fərqləndirmək","`type()` ilə dəyərin növünü yoxlamaq","Mətnləri `+` ilə birləşdirmək və niyə `\"5\" + \"5\"` nəticəsinin `55` olduğunu izah etmək","Kəsr ədədlərin hesablamada nə üçün bəzən çox kiçik fərq verdiyini bilmək"],"prerequisites":["Dərs 1.3: dəyişənlər"]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('61000000-0000-4000-8000-000000000133', '30000000-0000-4000-8000-000000000004', 'az', 'code', 3, '3 əsas məlumat növü: str, int, float', '{"language":"python","filename":"novler.py","code":"ad = \"Nigar\"      # str (string) -> mətn\nyas = 21          # int (integer) -> tam ədəd\nqiymet = 3.50     # float -> kəsr (onluq) ədəd\n\nprint(5 + 5)      # ədədləri toplayır -> 10\nprint(\"5\" + \"5\")  # mətnləri yan-yana yapışdırır -> 55","expected_output":"10\n55"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('25f95aa3-2721-4d38-800b-824a3864b2a0', '30000000-0000-4000-8000-000000000004', 'az', 'code', 4, 'type() ilə dəyərin növünü yoxlamaq', '{"language":"python","filename":"type_yoxla.py","code":"print(type(\"Salam\"))\nprint(type(21))\nprint(type(3.5))","expected_output":"<class ''str''>\n<class ''int''>\n<class ''float''>"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('61000000-0000-4000-8000-000000000134', '30000000-0000-4000-8000-000000000004', 'az', 'explanation', 5, 'Niyə fərqli nəticələr alındı?', '{"text":"Eyni `+` işarəsi məlumatın növünə görə fərqli davranır:","steps":[{"line":1,"note":"`str` (mətn): həmişə dırnaq içində yazılır (`\"Bakı\"`, `\"2026\"`)."},{"line":2,"note":"`int` (tam ədəd): nöqtəsiz müsbət, mənfi və ya sıfır ədədlər (`0`, `21`, `-5`)."},{"line":3,"note":"`float` (kəsr ədəd): nöqtə ilə yazılan onluq ədədlər (`3.5`, `19.99`). Vergül yox, nöqtə istifadə olunur!"},{"line":5,"note":"İki ədədi `+` ilə topladıqda riyazi toplama (`10`), iki mətni `+` ilə birləşdirdikdə isə bitişdirmə (`\"55\"`) baş verir."}]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('c8b2454d-707f-4f1a-8e33-29f7ce1d05f9', '30000000-0000-4000-8000-000000000004', 'az', 'code', 6, 'Mətnləri birləşdirmək (+)', '{"language":"python","filename":"metn_birlesdirme.py","code":"ad = \"Aysel\"\nprint(\"Salam, \" + ad + \"!\")","expected_output":"Salam, Aysel!"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('64b515f4-ab82-4d55-8c3b-cad39f3198e3', '30000000-0000-4000-8000-000000000004', 'az', 'note', 7, 'Boşluğu özünüz əlavə edirsiniz', '{"text":"Mətnləri `+` ilə birləşdirdikdə Python aralarına boşluq qoymur. Ona görə `\"Salam, \"` sözündə vergüldən sonra boşluğu özümüz yazdıq. Vergüllə çap etdikdə (`print(\"Salam,\", ad)`) isə boşluğu `print()` avtomatik qoyur. Bu iki üsul fərqli işləyir."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('61000000-0000-4000-8000-000000000135', '30000000-0000-4000-8000-000000000004', 'az', 'example', 8, 'Real Nümunə: Market Çeki', '{"scenario":"3 ədəd çörək alırıq, biri 0.50 AZN-dir. Ümumi məbləği hesablayaq:","language":"python","code":"mehsul = \"Çörək\"\nqiymet = 0.5\nsay = 3\ncem = qiymet * say\nprint(mehsul, \"üçün ödəniş:\", cem, \"AZN\")","expected_output":"Çörək üçün ödəniş: 1.5 AZN","walkthrough":"Kəsr ədədi (`float`) tam ədədə (`int`) vurduqda nəticə `float` olur. `*` vurma işarəsidir. Nəticə `1.5` çıxır (`1.50` yox — Python lazımsız sıfırları yazmır)."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('d7370254-524c-4906-86ce-8c9b5c582baf', '30000000-0000-4000-8000-000000000004', 'az', 'code', 9, 'Dəyişənin dəyərini hesablama ilə yeniləmək', '{"language":"python","filename":"xal_artimi.py","code":"xal = 10\nxal = xal + 5\nprint(xal)","expected_output":"15"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('fa9af7b1-76ab-4727-85d9-16f182acbced', '30000000-0000-4000-8000-000000000004', 'az', 'note', 10, '`xal = xal + 5` riyaziyyatda səhv görünür, Python-da yox', '{"text":"Proqramlaşdırmada `=` \"bərabərdir\" yox, \"yaz\" deməkdir. Python əvvəl sağ tərəfi hesablayır (`10 + 5 = 15`), sonra nəticəni `xal` adına yazır. Beləliklə `xal` indi `15` olur."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('766ce076-3b5e-403e-8afb-7fedae1d9767', '30000000-0000-4000-8000-000000000004', 'az', 'note', 11, 'Diqqət: kəsr ədədlərdə çox kiçik fərq ola bilər', '{"text":"Python-da `print(0.1 + 0.2)` yazsanız nəticə `0.30000000000000004` çıxır. Bu Python-un xətası deyil: kompüter kəsr ədədləri ikilik say sistemində saxlayır və `0.1` kimi bəzi ədədləri ikilik sistemdə tam dəqiq yazmaq mümkün olmur. Bu bütün proqramlaşdırma dillərində belədir. Növbəti modulda `round()` ilə nəticəni lazımi qədər yuvarlaqlaşdırmağı öyrənəcəyik."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('61000000-0000-4000-8000-000000000136', '30000000-0000-4000-8000-000000000004', 'az', 'warning', 12, 'Tez-tez edilən xəta: Mətnlə ədədi + ilə toplamaq', '{"text":"Python `\"Yaşım: \" + 20` yazdıqda xəta (`TypeError`) verir. Ən sadə düzəliş: mətni və ədədi `print()` daxilində vergüllə ayırmaq.","common_mistake":"print(\"Yaşım: \" + 20)","expected_error":"TypeError","why_it_happens":"Python növləri öz-özünə çevirmir. `+` iki mətni birləşdirməyi və ya iki ədədi toplamağı bilir, amma mətnlə ədədi birlikdə nə edəcəyini bilmir. Siz hansını istədiyinizi qərar verməlisiniz.","corrected_code":"print(\"Yaşım:\", 20)"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('61000000-0000-4000-8000-000000000137', '30000000-0000-4000-8000-000000000004', 'az', 'exercise', 13, 'Modul 1 Praktikası: Alış-veriş hesabı', '{"display_mode":"inline"}'::jsonb, '40000000-0000-4000-8000-000000000003', NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('6c55033c-1c28-487b-8850-dd9e2aefeab5', '30000000-0000-4000-8000-000000000004', 'az', 'explanation', 14, 'Çətinlik: Kafe hesabı', '{"text":"Çayın qiyməti 1.5 AZN, sən 4 çay alırsan. Qəhvənin qiyməti 2.5 AZN, sən 2 qəhvə alırsan. Hər biri üçün ayrıca dəyişən yarat. Ümumi məbləği hesabla və ekrana `Cəmi: 11.0 AZN` çıxar. Düşün: qiymətlər üçün hansı növ lazımdır, saylar üçün hansı?","language":"python","reveal_title":"Əvvəlcə özün cəhd et — Nümunə həlli göstər","reveal_code":"cay_qiymeti = 1.5\ncay_sayi = 4\nqehve_qiymeti = 2.5\nqehve_sayi = 2\ncemi = cay_qiymeti * cay_sayi + qehve_qiymeti * qehve_sayi\nprint(\"Cəmi:\", cemi, \"AZN\")","reveal_explanation":"Qiymətlər kəsr olduğu üçün `float`, saylar isə tam olduğu üçün `int`-dir. `cay_qiymeti * cay_sayi` = `6.0`, `qehve_qiymeti * qehve_sayi` = `5.0`. Python hesablamada vurmanı toplamadan əvvəl yerinə yetirir, ona görə ayrıca mötərizə lazım deyil. Cəmi: `6.0 + 5.0 = 11.0`. Nəticədə `11.0` (kəsr) çap olunur, çünki `float` ilə hesablama `float` verir."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('61000000-0000-4000-8000-000000000138', '30000000-0000-4000-8000-000000000004', 'az', 'quiz', 15, 'Modul 1 Yekun Testi', '{"display_mode":"inline"}'::jsonb, NULL, '50000000-0000-4000-8000-000000000014', true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('61000000-0000-4000-8000-000000000139', '30000000-0000-4000-8000-000000000004', 'az', 'summary', 16, 'Modul 1 Tamamlandı!', '{"key_takeaways":["Artıq proqramlaşdırmanın məntiqini, `print()` əmrini, dəyişənləri və 3 əsas məlumat növünü (`str`, `int`, `float`) bilirsiniz.","Kəsr ədədlər həmişə nöqtə (`.`) ilə yazılır (`2.5`), mətnlər isə dırnaqla (`\"2.5\"`).","Fərqli növləri yan-yana çap etmək üçün `print()` daxilində vergüldən istifadə edin."],"next_step_hint":"Modul 2-də proqramlarınız canlanacaq: istifadəçidən məlumat alacaq və şərtlərə görə qərar verəcək!"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('62000000-0000-4000-8000-000000000201', '30000000-0000-4000-8000-000000000005', 'az', 'heading', 1, NULL, '{"level":2,"text":"Proqramı necə canlı və interaktiv edirik?"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('62000000-0000-4000-8000-000000000202', '30000000-0000-4000-8000-000000000005', 'az', 'paragraph', 2, 'Niyə bu mövzunu öyrənirik?', '{"text":"İndiyə qədər yazdığımız proqramlarda bütün məlumatı özümüz kodun içinə yazırdıq. Amma real tətbiqlər — məsələn, bankomat, qeydiyyat forması və ya mesaj proqramı — istifadəçidən məlumat alır. Python-da bunu `input()` funksiyası ilə edirik.","objectives":["`input()` ilə istifadəçidən məlumat oxumaq","Prompt (istifadəçiyə sual) yazmaq","`input()`-un həmişə `str` qaytardığını bilmək və bunu `type()` ilə yoxlamaq"],"prerequisites":["Dərs 1.3: dəyişənlər","Dərs 1.4: `str` növü və mətnlərin `+` ilə birləşdirilməsi"]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('62000000-0000-4000-8000-000000000203', '30000000-0000-4000-8000-000000000005', 'az', 'code', 3, 'İstifadəçidən ad soruşmaq', '{"language":"python","filename":"dialoq.py","code":"ad = input(\"Adınız nədir? \")\nprint(\"Salam,\", ad, \"- Kodera-ya xoş gəldin!\")","expected_output":"Adınız nədir? Aysel\nSalam, Aysel - Kodera-ya xoş gəldin!","verify_stdin":"Aysel"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('62000000-0000-4000-8000-000000000204', '30000000-0000-4000-8000-000000000005', 'az', 'explanation', 4, 'Kod işləyərkən nə baş verir?', '{"text":"`input()` çağırılanda proqram dayanır və istifadəçinin cavab yazmasını gözləyir:","steps":[{"line":1,"note":"`input(...)` istifadəçinin yazdığı mətni oxuyur və `ad` adlı dəyişənə saxlayır."},{"line":2,"note":"Sonra `print()` həmin dəyişəndən istifadə edərək fərdi salamlaşma göstərir."}]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('4990762c-6149-4384-8623-e0c6ef28d979', '30000000-0000-4000-8000-000000000005', 'az', 'note', 5, 'Prompt nədir və ekranda nə görünür?', '{"text":"`input(\"Adınız nədir? \")` içindəki mətn **prompt** adlanır — istifadəçiyə verilən sualdır. Proqram həmin sualı yazır, dayanır və istifadəçi cavabı yazıb Enter düyməsinə basana qədər gözləyir. Yuxarıdakı nümunədə `Aysel` sözünü istifadəçi yazıb; kod yazmır. Prompt-un sonunda boşluq qoymaq cavabın sualdan ayrı görünməsi üçündür."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('d858b28b-ab52-4310-8050-f2c40babd5f3', '30000000-0000-4000-8000-000000000005', 'az', 'code', 6, 'input() həqiqətən str qaytarır', '{"language":"python","filename":"input_tipi.py","code":"yas = input(\"Yaş: \")\nprint(type(yas))","verify_stdin":"20","expected_output":"Yaş: 20\n<class ''str''>"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('7aaa1288-ea35-473b-8d8a-3d02930e7042', '30000000-0000-4000-8000-000000000005', 'az', 'code', 7, 'İki ayrı input()', '{"language":"python","filename":"ad_soyad.py","code":"ad = input(\"Ad: \")\nsoyad = input(\"Soyad: \")\nprint(ad + \" \" + soyad)","verify_stdin":"Aysel\nMəmmədova","expected_output":"Ad: Aysel\nSoyad: Məmmədova\nAysel Məmmədova"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('62000000-0000-4000-8000-000000000205', '30000000-0000-4000-8000-000000000005', 'az', 'warning', 8, 'Vacib qayda: input() həmişə mətn qaytarır!', '{"text":"İstifadəçi klaviaturadan `20` yazsa belə, Python bunu ədəd kimi yox, `\"20\"` mətni (`str`) kimi qəbul edir. Növbəti dərsdə onu ədədə çevirməyi öyrənəcəyik.","common_mistake":"yas = input()\nprint(yas + 1)","verify_stdin":"20","expected_error":"TypeError","why_it_happens":"`input()` hər şeyi mətn kimi oxuyur. `yas` içində ədəd `20` yox, mətn `\"20\"` var. Mətnlə ədəd `+` ilə toplanmır (Dərs 1.4).","corrected_code":"yas = input()\nprint(\"Yaş:\", yas)"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('62000000-0000-4000-8000-000000000206', '30000000-0000-4000-8000-000000000005', 'az', 'exercise', 9, 'Özün sına: Fərdi salamlaşma', '{"display_mode":"inline"}'::jsonb, '40000000-0000-4000-8000-000000000004', NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('57503902-7027-4d29-8a98-471d12c206f1', '30000000-0000-4000-8000-000000000005', 'az', 'explanation', 10, 'Çətinlik: Tanışlıq proqramı', '{"text":"İstifadəçidən əvvəl adını, sonra yaşadığı şəhəri soruş. Sonra bir cümlə çıxar: `Salam, Aysel! Bakı şəhərində yaşayırsan.` (ad və şəhər istifadəçinin yazdığı olsun). Yalnız bu dərsdə və əvvəlkilərdə öyrəndiklərindən istifadə et.","language":"python","verify_stdin":"Aysel\nBakı","reveal_title":"Əvvəlcə özün cəhd et — Nümunə həlli göstər","reveal_code":"ad = input(\"Adınız: \")\nseher = input(\"Şəhər: \")\nprint(\"Salam, \" + ad + \"! \" + seher + \" şəhərində yaşayırsan.\")","reveal_explanation":"İki `input()` iki ayrı dəyişənə yazılır. Sonra mətnlər `+` ilə birləşdirilir. Boşluqları özümüz mətnin içinə yazırıq: `\"! \"` və `\" şəhərində...\"`. Əgər `+` əvəzinə vergül istifadə etsəniz, `print()` boşluğu özü qoyar, amma `!` işarəsindən əvvəl də boşluq əmələ gələr (`Aysel !`)."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('62000000-0000-4000-8000-000000000207', '30000000-0000-4000-8000-000000000005', 'az', 'quiz', 11, 'Bilik yoxlaması', '{"display_mode":"inline"}'::jsonb, NULL, '50000000-0000-4000-8000-000000000021', true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('62000000-0000-4000-8000-000000000208', '30000000-0000-4000-8000-000000000005', 'az', 'summary', 12, 'Dərs 2.1 Xülasəsi', '{"key_takeaways":["`input()` istifadəçidən məlumat oxuyur və dəyişəndə saxlamağa imkan verir.","`input()` nəticəsi həmişə mətn (`str`) növündə olur."],"next_step_hint":"İndi daxil edilən rəqəmlərlə real hesablamalar aparmağı öyrənək!"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('62000000-0000-4000-8000-000000000209', '30000000-0000-4000-8000-000000000006', 'az', 'heading', 1, NULL, '{"level":2,"text":"Mətni ədədə çevirmək və hesablamalar"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('62000000-0000-4000-8000-000000000210', '30000000-0000-4000-8000-000000000006', 'az', 'paragraph', 2, 'Niyə bu mövzunu öyrənirik?', '{"text":"İstifadəçidən yaş, qiymət və ya məsafə aldıqda onun üzərində toplama, çıxma, vurma və bölmə etmək istəyirik. Bunun üçün `input()`-dan gələn mətni `int()` (tam ədəd) və ya `float()` (kəsr ədəd) funksiyasına ötürürük.","objectives":["Mətni `int()` və `float()` ilə ədədə çevirmək","`+ - * / // % **` operatorlarının nə etdiyini bilmək","Əməliyyat sırasını (vurma toplamadan əvvəl) bilmək","`round()` ilə nəticəni yuvarlaqlaşdırmaq"],"prerequisites":["Dərs 2.1: `input()` həmişə `str` qaytarır","Dərs 1.4: `int` və `float` növləri"]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('62000000-0000-4000-8000-000000000211', '30000000-0000-4000-8000-000000000006', 'az', 'code', 3, 'Əsas riyazi operatorlar', '{"language":"python","filename":"hesablama.py","code":"a = 15\nb = 4\nprint(\"Toplama:\", a + b)\nprint(\"Çıxma:\", a - b)\nprint(\"Vurma:\", a * b)\nprint(\"Bölmə:\", a / b)","expected_output":"Toplama: 19\nÇıxma: 11\nVurma: 60\nBölmə: 3.75"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('587214b6-d463-4e1c-8d72-2c298017dfe3', '30000000-0000-4000-8000-000000000006', 'az', 'code', 4, 'Daha 3 operator: //, % və **', '{"language":"python","filename":"operatorlar.py","code":"print(15 / 4)\nprint(15 // 4)\nprint(15 % 4)\nprint(2 ** 5)\nprint(10 / 2)","expected_output":"3.75\n3\n3\n32\n5.0"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('7576c8a2-c913-4bd7-8176-72e216613bd7', '30000000-0000-4000-8000-000000000006', 'az', 'note', 5, 'Operatorların mənası', '{"text":"`/` — adi bölmə, nəticə həmişə kəsr (`float`) olur, hətta tam bölünsə də: `10 / 2` → `5.0`.\n`//` — tam bölmə: kəsr hissəni atır (`15 // 4` → `3`, çünki 15-də 4 üç dəfə sığır).\n`%` — qalıq: bölmədən sonra qalan (`15 % 4` → `3`, çünki 15 = 4·3 + 3).\n`**` — qüvvət (`2 ** 5` = 2·2·2·2·2 = 32)."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('abbb99c6-8d63-40f3-8ccf-e332d53dbe8b', '30000000-0000-4000-8000-000000000006', 'az', 'code', 6, 'Əməliyyat sırası', '{"language":"python","filename":"sira.py","code":"print(2 + 3 * 4)\nprint((2 + 3) * 4)","expected_output":"14\n20"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('8b72557a-fc7c-4d6d-809b-677e23eb186e', '30000000-0000-4000-8000-000000000006', 'az', 'note', 7, 'Riyaziyyatdakı kimi: əvvəl vurma, sonra toplama', '{"text":"Python riyaziyyatdakı qaydaya əməl edir: əvvəl mötərizə, sonra `**`, sonra `*`, `/`, `//`, `%`, ən sonda `+` və `-`. Şübhə edirsinizsə mötərizə qoyun — həm sıranı dəqiqləşdirir, həm də kodu oxunaqlı edir."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('62000000-0000-4000-8000-000000000212', '30000000-0000-4000-8000-000000000006', 'az', 'example', 8, 'Real Nümunə: Taksi Gediş Haqqı', '{"scenario":"Açılış qiyməti 2 AZN, hər kilometr isə 0.80 AZN olan taksi hesablayıcısı:","language":"python","code":"km = float(input(\"Məsafə (km): \"))\node = 2 + (km * 0.80)\nprint(\"Ödəniş:\", ode, \"AZN\")","expected_output":"Məsafə (km): 5\nÖdəniş: 6.0 AZN","walkthrough":"`float(input())` istifadəçinin yazdığı `\"5\"` və ya `\"3.5\"` mətnini kəsr ədədə çevirir ki, `0.80`-ə vura bilək.","verify_stdin":"5"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('09f3400c-bf9f-461a-828a-53a1fdb45a23', '30000000-0000-4000-8000-000000000006', 'az', 'code', 9, 'int(), float(), str() və round()', '{"language":"python","filename":"cevirmeler.py","code":"print(int(\"42\") + 1)\nprint(float(\"3.5\") * 2)\nprint(int(3.9))\nprint(\"Yaş: \" + str(20))\nprint(round(3.14159, 2))\nprint(round(0.1 + 0.2, 2))","expected_output":"43\n7.0\n3\nYaş: 20\n3.14\n0.3"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('7d863133-3744-42d1-8e7f-a38d8ce60dc2', '30000000-0000-4000-8000-000000000006', 'az', 'note', 10, 'Hər çevirmə nə edir?', '{"text":"`int(\"42\")` — mətni tam ədədə çevirir. `float(\"3.5\")` — mətni kəsr ədədə çevirir. `int(3.9)` — kəsr ədədi tam ədədə çevirir, amma **yuvarlaqlaşdırmır**, kəsr hissəni atır (`3`). `str(20)` — ədədi mətnə çevirir, beləcə `+` ilə mətnlə birləşdirmək olar (Dərs 1.4-dəki xətanın düzəlişi). `round(x, 2)` — ədədi 2 onluq rəqəmə yuvarlaqlaşdırır; Dərs 1.4-də gördüyümüz `0.30000000000000004` kimi nəticələri səliqəyə salmaq üçün də istifadə olunur."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('62000000-0000-4000-8000-000000000213', '30000000-0000-4000-8000-000000000006', 'az', 'warning', 11, 'Tez-tez edilən xəta: Rəqəm olmayan mətni int() etmək', '{"text":"`int(\"salam\")` yazdıqda Python `\"salam\"` sözünü rəqəmə çevirə bilmədiyi üçün `ValueError` verir. Eyni səbəbdən `int(\"3.5\")` də xəta verir, çünki `\"3.5\"` tam ədəd formatında deyil — kəsr üçün `float(\"3.5\")` istifadə olunur.","common_mistake":"x = int(\"3.5\")","expected_error":"ValueError","why_it_happens":"`int()` yalnız `\"42\"` kimi tam ədəd formatlı mətni çevirə bilir. Nöqtəli yazı onun üçün tam ədəd deyil.","corrected_code":"x = float(\"3.5\")\nprint(x)"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('9f410d16-96c8-47c6-86e6-76573172c087', '30000000-0000-4000-8000-000000000006', 'az', 'warning', 12, 'Xəta mesajı yoxdur, amma nəticə səhvdir', '{"text":"`input()` mətn qaytardığı üçün `yas * 2` ədədi iki dəfə artırmır — mətni iki dəfə təkrarlayır. Python bunu xəta saymır, ona görə daha təhlükəlidir: proqram işləyir, amma səhv nəticə verir.","common_mistake":"yas = input(\"Yaş: \")\nprint(yas * 2)","verify_stdin":"20","why_it_happens":"`yas` içində mətn `\"20\"` var. Mətni `2`-yə vurduqda Python onu iki dəfə yan-yana yazır: `\"2020\"`. İstədiyimiz `40` deyil.","corrected_code":"yas = int(input(\"Yaş: \"))\nprint(yas * 2)"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('62000000-0000-4000-8000-000000000214', '30000000-0000-4000-8000-000000000006', 'az', 'exercise', 13, 'Özün sına: Yaş kalkulyatoru', '{"display_mode":"inline"}'::jsonb, '40000000-0000-4000-8000-000000000005', NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('addd222c-dcc9-4337-8a47-8c218507617b', '30000000-0000-4000-8000-000000000006', 'az', 'explanation', 14, 'Çətinlik: Dəqiqələri saata çevir', '{"text":"İstifadəçidən dəqiqə sayını (tam ədəd) al. Ekrana neçə saat və neçə dəqiqə olduğunu çıxar. Məsələn, `135` daxil edildikdə `2 saat 15 dəqiqə` çıxsın. İpucu: 135 dəqiqədə neçə tam saat var? Qalan neçə dəqiqədir? Bu dərsdə öyrəndiyin iki operatoru düşün.","language":"python","verify_stdin":"135","reveal_title":"Əvvəlcə özün cəhd et — Nümunə həlli göstər","reveal_code":"deqiqe = int(input(\"Dəqiqə: \"))\nsaat = deqiqe // 60\nqalan = deqiqe % 60\nprint(saat, \"saat\", qalan, \"dəqiqə\")","reveal_explanation":"`135 // 60` = `2` (tam saat sayı). `135 % 60` = `15` (60-a bölündükdən sonra qalan dəqiqə). Test: `60` daxil etsək `1 saat 0 dəqiqə`, `59` daxil etsək `0 saat 59 dəqiqə` çıxır — hər ikisi düzgündür. `int()` lazımdır, çünki `input()` mətn qaytarır."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('62000000-0000-4000-8000-000000000215', '30000000-0000-4000-8000-000000000006', 'az', 'quiz', 15, 'Bilik yoxlaması', '{"display_mode":"inline"}'::jsonb, NULL, '50000000-0000-4000-8000-000000000022', true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('62000000-0000-4000-8000-000000000216', '30000000-0000-4000-8000-000000000006', 'az', 'summary', 16, 'Dərs 2.2 Xülasəsi', '{"key_takeaways":["Tam ədəd üçün `int(input())`, kəsr ədəd üçün `float(input())` istifadə edin.","Python-da əsas operatorlar `+`, `-`, `*`, `/` işarələridir."],"next_step_hint":"Növbəti dərsdə proqrama şərtlərə əsasən qərar verməyi (`if`/`else`) öyrədəcəyik."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('62000000-0000-4000-8000-000000000217', '30000000-0000-4000-8000-000000000007', 'az', 'heading', 1, NULL, '{"level":2,"text":"Proqram necə qərar verir?"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('62000000-0000-4000-8000-000000000218', '30000000-0000-4000-8000-000000000007', 'az', 'paragraph', 2, 'Niyə bu mövzunu öyrənirik?', '{"text":"Həyatda hər gün şərtlərə görə qərar veririk: \"Əgər yağış yağırsa, çətir götür; əks halda götürmə\". Və ya \"Əgər avtobus kartında balans 0.50 AZN-dən çoxdursa, keç; yoxsa xəbərdarlıq göstər\". Python-da bu məntiq `if` (əgər), `elif` (yox əgər) və `else` (əks halda) sözləri ilə yazılır.","objectives":["Müqayisənin `True` və ya `False` nəticə verdiyini bilmək","`if`, `elif`, `else` ilə proqrama qərar verdirmək","İki nöqtə `:` və içəridən yazılan blok (indentation) qaydasını tətbiq etmək","`=` və `==` fərqini bilmək"],"prerequisites":["Dərs 2.2: ədədlərlə müqayisə və hesablama","Dərs 2.1: `input()`"]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('2dd8f4b6-2646-4a50-8e16-a2f7ab0d4f06', '30000000-0000-4000-8000-000000000007', 'az', 'code', 3, 'Müqayisənin nəticəsi: True və False', '{"language":"python","filename":"muqayise.py","code":"print(5 > 3)\nprint(5 == 3)\nprint(type(5 > 3))","expected_output":"True\nFalse\n<class ''bool''>"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('bed437b9-c914-4ad5-8cfe-a791e46d68d3', '30000000-0000-4000-8000-000000000007', 'az', 'note', 4, 'Müqayisə sualdır, cavab isə True və ya False', '{"text":"Python-da müqayisə bir sual kimidir: \"5 üçdən böyükdürmü?\" Cavab yalnız iki ola bilər: `True` (doğru) və ya `False` (yanlış). Bu iki dəyər `bool` növünə aiddir. `if` bu cavaba baxır: `True` olarsa içəridəki blok işləyir. Qeyd: müqayisə üçün `==` iki bərabərlik işarəsi ilə yazılır, çünki tək `=` artıq \"dəyişənə yaz\" mənasını daşıyır (Dərs 1.3)."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('62000000-0000-4000-8000-000000000219', '30000000-0000-4000-8000-000000000007', 'az', 'code', 5, 'Avtobus kartı balansı yoxlaması', '{"language":"python","filename":"balans.py","code":"balans = 1.20\nif balans >= 0.50:\n    print(\"Keçid uğurludur!\")\nelse:\n    print(\"Balans kifayət etmir.\")","expected_output":"Keçid uğurludur!"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('62000000-0000-4000-8000-000000000220', '30000000-0000-4000-8000-000000000007', 'az', 'explanation', 6, 'Kod necə icra olunur? (addım-addım)', '{"text":"Avtobus kartı kodunu Python bu qaydada icra edir:","steps":[{"line":1,"note":"`balans` dəyişəninə `1.20` yazılır."},{"line":2,"note":"Python `balans >= 0.50` şərtini hesablayır: `1.20 >= 0.50` doğrudur, nəticə `True`-dur. Sətrin sonundakı `:` göstərir ki, şərt doğru olsa hansı blok işləyəcək aşağıdadır."},{"line":3,"note":"Şərt `True` olduğu üçün 4 boşluq içəridən yazılmış bu sətir icra olunur və ekrana `Keçid uğurludur!` çıxır."},{"line":4,"note":"`else:` — şərt `False` olsaydı işləyəcək hissə. Burada şərt doğru idi, ona görə `else` bloku atlanır."},{"line":5,"note":"Bu sətir `else` blokuna aiddir və bu dəfə icra olunmur."}]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('dd7e5345-b9cb-4a43-8b19-3582b7b55bda', '30000000-0000-4000-8000-000000000007', 'az', 'note', 7, 'Müqayisə işarələri', '{"text":"`==` bərabərdir, `!=` bərabər deyil, `>` böyükdür, `<` kiçikdir, `>=` böyük və ya bərabərdir, `<=` kiçik və ya bərabərdir. Sərhəd dəyərlərə diqqət edin: `51 >= 51` doğrudur, `51 > 51` isə yanlışdır."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('62000000-0000-4000-8000-000000000221', '30000000-0000-4000-8000-000000000007', 'az', 'example', 8, 'Birdən çox seçim: if / elif / else', '{"scenario":"Hava temperaturuna görə geyim məsləhəti verən proqram:","language":"python","code":"temp = 18\nif temp >= 25:\n    print(\"Hava istidir, yüngül geyinin.\")\nelif temp >= 15:\n    print(\"Hava mülayimdir.\")\nelse:\n    print(\"Hava soyuqdur, gödəkçə geyinin.\")","expected_output":"Hava mülayimdir.","walkthrough":"Python şərtləri yuxarıdan aşağıya yoxlayır və ilk doğru olan bloku icra edib çıxır."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('4b07f4c1-0044-458a-82d8-f77aec8d8ce4', '30000000-0000-4000-8000-000000000007', 'az', 'warning', 9, 'Məntiq xətası: şərtlərin sırası', '{"text":"Python `elif` şərtlərini yuxarıdan aşağı yoxlayır və ilk doğru olanı icra edib dayanır. Əgər geniş şərti əvvələ yazsanız, dar şərt heç vaxt işləməyəcək. Xəta mesajı yoxdur, proqram işləyir, amma yanlış nəticə verir.","common_mistake":"temp = 30\nif temp >= 15:\n    print(\"Mülayim\")\nelif temp >= 25:\n    print(\"İsti\")","why_it_happens":"`30 >= 15` doğrudur, ona görə Python birinci blokun işini görüb dayanır. `elif temp >= 25` yoxlanmır belə. Şərtləri ən dardan (ən xüsusidən) ən genişə doğru yazmaq lazımdır.","corrected_code":"temp = 30\nif temp >= 25:\n    print(\"İsti\")\nelif temp >= 15:\n    print(\"Mülayim\")\nelse:\n    print(\"Soyuq\")"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('62000000-0000-4000-8000-000000000222', '30000000-0000-4000-8000-000000000007', 'az', 'warning', 10, 'Ən çox edilən xəta: iki nöqtə və ya içəridən yazı unutmaq', '{"text":"İki nöqtəni (`:`) unutsanız Python `SyntaxError` verir. Şərtdən sonra gələn sətri içəridən (4 boşluq) yazmasanız `IndentationError` verir. Redaktorda Tab düyməsi adətən 4 boşluq qoyur, amma eyni faylda Tab və boşluğu qarışdırmayın.","common_mistake":"if bal >= 51\n    print(\"Keçdiniz\")","expected_error":"SyntaxError","why_it_happens":"Python şərtin harada bitdiyini iki nöqtə ilə başa düşür. İki nöqtə olmadan sətrin nə demək istədiyini oxuya bilmir.","corrected_code":"bal = 60\nif bal >= 51:\n    print(\"Keçdiniz\")"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('d7afc253-df79-4873-8241-6f7c02c97937', '30000000-0000-4000-8000-000000000007', 'az', 'warning', 11, 'Bərabərlik üçün = yox, == yazın', '{"text":"`if yas = 18:` yazsanız Python `SyntaxError` verir, çünki tək `=` dəyər mənimsətmək üçündür, müqayisə üçün deyil.","common_mistake":"yas = 18\nif yas = 18:\n    print(\"Tam 18 yaş\")","expected_error":"SyntaxError","why_it_happens":"Python şərt yerində müqayisə gözləyir. Tək `=` müqayisə deyil, dəyər yazmaqdır.","corrected_code":"yas = 18\nif yas == 18:\n    print(\"Tam 18 yaş\")"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('6fd15f33-2d60-4f2e-8ebb-0cefbff98f03', '30000000-0000-4000-8000-000000000007', 'az', 'warning', 12, 'Bloku içəridən yazmamaq (IndentationError)', '{"text":"Şərtdən sonra gələn sətir 4 boşluq içəridən yazılmalıdır. Bu, Python-a həmin sətrin şərtə aid olduğunu bildirir.","common_mistake":"bal = 60\nif bal >= 51:\nprint(\"Keçdiniz\")","expected_error":"IndentationError","why_it_happens":"Python blokun harada başlayıb harada bitdiyini içəridən yazılmış sətirlərlə müəyyən edir. İçəri yazılmayan sətir blokun daxilində hesab edilmir, ona görə blok boş qalır.","corrected_code":"bal = 60\nif bal >= 51:\n    print(\"Keçdiniz\")"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('62000000-0000-4000-8000-000000000223', '30000000-0000-4000-8000-000000000007', 'az', 'exercise', 13, 'Özün sına: İmtahan nəticəsi', '{"display_mode":"inline"}'::jsonb, '40000000-0000-4000-8000-000000000006', NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('596106a3-429d-41b9-8f06-8360409ae787', '30000000-0000-4000-8000-000000000007', 'az', 'explanation', 14, 'Çətinlik: Cüt, yoxsa tək?', '{"text":"İstifadəçidən tam ədəd al. Ədəd cütdürsə `Cüt`, əks halda `Tək` yazdır. İpucu: cüt ədəd 2-yə qalıqsız bölünür. Qalığı tapmaq üçün hansı operatoru öyrəndin? Sonra qalığın nəyə bərabər olduğunu `==` ilə yoxla.","language":"python","verify_stdin":"7","reveal_title":"Əvvəlcə özün cəhd et — Nümunə həlli göstər","reveal_code":"n = int(input(\"Ədəd: \"))\nif n % 2 == 0:\n    print(\"Cüt\")\nelse:\n    print(\"Tək\")","reveal_explanation":"`n % 2` ədədin 2-yə bölünməsindən qalan hissəni verir: cüt ədəddə `0`, tək ədəddə `1`. Şərt `n % 2 == 0` cüt ədədlərdə `True` olur. Yoxlayın: `0` cütdür (`0 % 2 == 0`), `7` təkdir (`7 % 2 == 1`)."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('62000000-0000-4000-8000-000000000224', '30000000-0000-4000-8000-000000000007', 'az', 'quiz', 15, 'Bilik yoxlaması', '{"display_mode":"inline"}'::jsonb, NULL, '50000000-0000-4000-8000-000000000023', true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('62000000-0000-4000-8000-000000000225', '30000000-0000-4000-8000-000000000007', 'az', 'summary', 16, 'Dərs 2.3 Xülasəsi', '{"key_takeaways":["`if`, `elif`, `else` proqramın şərtlərə görə fərqli yollar seçməsini təmin edir.","Müqayisə üçün `==`, böyük-bərabər üçün `>=`, kiçik-bərabər üçün `<=` yazılır.","Şərtin altındakı sətirlər mütləq 4 boşluq (Tab) içəridən başlamalıdır."],"next_step_hint":"İndi bütün öyrəndiklərinizi bir araya gətirib ilk mini-layihənizi yazın!"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('62000000-0000-4000-8000-000000000226', '30000000-0000-4000-8000-000000000008', 'az', 'heading', 1, NULL, '{"level":2,"text":"İlk real mini-layihənizə hazırsınız!"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('62000000-0000-4000-8000-000000000227', '30000000-0000-4000-8000-000000000008', 'az', 'paragraph', 2, NULL, '{"text":"Təbrik edirik! Heç bir başlanğıc bilik olmadan artıq `print()`, dəyişənlər, `str`/`int`/`float`, `input()`, riyazi hesablamalar və `if`/`elif`/`else` şərtlərini mənimsəmisiniz. İndi bunların hamısını bir real tapşırıqda birləşdirəcəyik: **Kino zalı üçün Ağıllı Bilet Qiymət Kalkulyatoru**."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('62000000-0000-4000-8000-000000000228', '30000000-0000-4000-8000-000000000008', 'az', 'explanation', 3, 'Məsələni kiçik addımlara bölək', '{"text":"Peşəkar proqramçılar heç vaxt kodu tələsik yazmırlar — əvvəlcə addımları planlaşdırırlar:","steps":[{"line":1,"note":"İstifadəçidən 2 məlumat al: `yas = int(input())` və `say = int(input())`."},{"line":2,"note":"Yaşa görə bir biletin qiymətini müəyyən et: 12-dən kiçik → 5 AZN; 12–64 arası → 10 AZN; 65 və yuxarı → 6 AZN."},{"line":3,"note":"Ümumi məbləği hesabla: `cem = qiymet * say`."},{"line":4,"note":"Nəticəni səliqəli çap et: `print(\"Ödəniş:\", cem, \"AZN\")`."}]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('62000000-0000-4000-8000-000000000229', '30000000-0000-4000-8000-000000000008', 'az', 'note', 4, '3 fərqli testlə yoxlanacaq', '{"text":"Aşağıdakı kodu işə saldıqda sistem proqramınızı avtomatik olaraq uşaq (8 yaş), böyük (25 yaş) və yaşlı (70 yaş) ssenariləri ilə yoxlayacaq."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('62000000-0000-4000-8000-000000000230', '30000000-0000-4000-8000-000000000008', 'az', 'exercise', 5, 'Mini-Layihə: Ağıllı Bilet Kalkulyatoru', '{"display_mode":"inline"}'::jsonb, '40000000-0000-4000-8000-000000000007', NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('de699529-91d3-446d-8131-59ab50038d7a', '30000000-0000-4000-8000-000000000008', 'az', 'explanation', 6, 'Layihənin nümunə həlli (özün cəhd etdikdən sonra bax)', '{"text":"Əvvəlcə öz həllini yaz və testlərlə yoxla. Ancaq ilişəndə həll nümunəsinə bax və öz kodunla müqayisə et.","language":"python","verify_stdin":"25\n3","reveal_title":"Nümunə həlli və izahı göstər","reveal_code":"yas = int(input())\nsay = int(input())\n\nif yas < 12:\n    qiymet = 5\nelif yas < 65:\n    qiymet = 10\nelse:\n    qiymet = 6\n\ncem = qiymet * say\nprint(\"Ödəniş:\", cem, \"AZN\")","reveal_explanation":"Əvvəl hər iki məlumat `int(input())` ilə ədədə çevrilir. Sonra `if/elif/else` yaşa görə bir biletin qiymətini `qiymet` dəyişəninə yazır: `yas < 12` → 5; əks halda `yas < 65` → 10; qalan hər şey (65 və yuxarı) → 6. `elif`-də `yas >= 12` yoxlamasını ayrıca yazmırıq, çünki `elif` yalnız birinci şərt yanlış olanda yoxlanır. Sonda `cem = qiymet * say` və nəticə çap olunur. Sərhəd testləri: `yas = 12` → 10 AZN (12 uşaq deyil), `yas = 65` → 6 AZN. Nə üçün şərtlər bu sırada yazılıb? Şərtlərin sırası Dərs 2.3-dəki kimi vacibdir."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('9e03c128-6db7-4105-89b8-63cf75fbcd8a', '30000000-0000-4000-8000-000000000008', 'az', 'explanation', 7, 'Əlavə çətinlik: Qrup endirimi', '{"text":"Layihəni genişləndir: 5 və ya daha çox bilet alanlara hər bilet 1 AZN ucuz olsun. İpucu: əvvəl bir biletin qiymətini tap, sonra ayrıca bir `if` ilə bilet sayını yoxla. Bu `if` əvvəlki `if/elif/else`-in içində olmalıdırmı, yoxsa ondan sonra?","language":"python","verify_stdin":"25\n5","reveal_title":"Əvvəlcə özün cəhd et — Nümunə həlli göstər","reveal_code":"yas = int(input())\nsay = int(input())\n\nif yas < 12:\n    qiymet = 5\nelif yas < 65:\n    qiymet = 10\nelse:\n    qiymet = 6\n\nif say >= 5:\n    qiymet = qiymet - 1\n\ncem = qiymet * say\nprint(\"Ödəniş:\", cem, \"AZN\")","reveal_explanation":"Qrup endirimi yaşdan asılı deyil, ona görə ayrıca `if` yazırıq və onu yaş şərtlərindən sonra qoyuruq: o, artıq tapılmış `qiymet`-i 1 azaldır. Əgər onu `elif`-ə birləşdirsəydik, yalnız yaş şərtlərindən biri işləyərdi və endirim tətbiq olunmazdı. Test: `25` yaş, `5` bilet → `9 * 5 = 45 AZN`."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('62000000-0000-4000-8000-000000000231', '30000000-0000-4000-8000-000000000008', 'az', 'quiz', 8, 'Modul 2 Yekun Testi', '{"display_mode":"inline"}'::jsonb, NULL, '50000000-0000-4000-8000-000000000024', true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('62000000-0000-4000-8000-000000000232', '30000000-0000-4000-8000-000000000008', 'az', 'summary', 9, 'İlk 2 Pulsuz Modulu Uğurla Tamamladınız!', '{"key_takeaways":["Sıfırdan başlayaraq istifadəçi ilə dialoq quran, hesablama aparan və qərar verən tam Python proqramı yazdınız.","Modul 3-dən etibarən for/while dövrləri, siyahılar (lists), funksiyalar və real layihələr sizi gözləyir."],"next_step_hint":"Aşağıdakı qeydiyyat dəvəti vasitəsilə müraciət edərək tam Python kursuna qoşula bilərsiniz."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('8c101436-07cc-4d2a-8a8d-518de1f9c090', '7c1394dc-7b6f-4279-83d0-20c92fb3c986', 'az', 'paragraph', 1, 'Niyə bu mövzunu öyrənirik?', '{"text":"Ad, e-poçt, parol, mesaj, ünvan — real proqramların böyük hissəsi mətnlə işləyir. İstifadəçinin yazdığı adı səliqəyə salmaq, parolun uzunluğunu yoxlamaq, e-poçtda @ işarəsi olub-olmadığına baxmaq üçün mətnin içinə baxa bilməliyik.","objectives":["`len()` ilə mətnin uzunluğunu tapmaq","İndeks ilə (`soz[0]`, `soz[-1]`) mətndəki konkret simvola çatmaq","Dilimləmə ilə (`soz[1:4]`) mətnin hissəsini götürmək","`upper()`, `lower()`, `strip()`, `replace()` metodlarını işlətmək","`in` ilə mətnin içində axtarış aparmaq","f-string ilə dəyişənləri mətnin içinə yerləşdirmək","Mətnin dəyişməz olduğunu və bunun nəticələrini anlamaq"],"prerequisites":["Dərs 1.4: `str` növü və `+` ilə birləşdirmə","Dərs 2.1: `input()` və dəyişənlər","Dərs 2.3: `if` ilə şərt"]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('0a247287-ea4e-46f6-847f-3b68b1f7ca29', '7c1394dc-7b6f-4279-83d0-20c92fb3c986', 'az', 'heading', 2, NULL, '{"level":2,"text":"Mətn simvollar sırasıdır"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('51f2e738-37b3-4269-8cb3-763ac1e58c23', '7c1394dc-7b6f-4279-83d0-20c92fb3c986', 'az', 'paragraph', 3, NULL, '{"text":"Mətn (`str`) bir-birinin ardınca düzülmüş simvollardır: hərflər, rəqəmlər, boşluq, durğu işarələri. `\"Kodera\"` mətnində 6 simvol var: K-o-d-e-r-a. Python hər simvola bir **indeks** (yer nömrəsi) verir. Diqqət: saymağa 1-dən yox, 0-dan başlayırıq! Yəni birinci simvolun indeksi 0, ikincinin 1-dir. **Metod** isə mətnin özünə bağlı hazır əməliyyatdır; nöqtə ilə çağırılır: `mətn.upper()`."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('dfaccb4e-b227-4590-83fc-6fb583ffb3e0', '7c1394dc-7b6f-4279-83d0-20c92fb3c986', 'az', 'example', 4, 'Analogiya: qatar vaqonları', '{"scenario":"Mətni vaqonlardan ibarət qatar kimi təsəvvür edin. Hər vaqonda bir simvol oturub. Vaqonlar 0-dan nömrələnir: 0-cı vaqon, 1-ci vaqon... `\"Kodera\"` qatarında 0-cı vaqonda `K`, 5-ci vaqonda `a` var. Sondan saymaq da olar: -1 sonuncu vaqondur.","language":"python","walkthrough":"Analogiyanın məhdudiyyəti: qatarda vaqonu dəyişdirmək olar, Python mətnində isə olmaz. Mətn dəyişməzdir (immutable): hazır mətnin içindəki simvolu yerində dəyişmək mümkün deyil, yalnız dəyişdirilmiş YENİ mətn yaratmaq olar."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('cfba5074-a99d-4332-8c33-53499c95f153', '7c1394dc-7b6f-4279-83d0-20c92fb3c986', 'az', 'heading', 5, NULL, '{"level":2,"text":"Mətnlər Python-da necə işləyir?"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('11b4f54d-9a59-46c8-89e4-a19fc7e27738', '7c1394dc-7b6f-4279-83d0-20c92fb3c986', 'az', 'paragraph', 6, NULL, '{"text":"1) `len(mətn)` simvolların sayını verir; boşluqlar da simvoldur. 2) `mətn[i]` — i indeksli simvolu verir. İndeks `0`-dan `len(mətn) - 1`-ə qədərdir; mənfi indeks sondan sayır (`-1` sonuncu). Mövcud olmayan indeks `IndexError` verir. 3) Dilimləmə `mətn[a:b]` a-dan başlayıb b-dən ƏVVƏLƏ qədər (b daxil deyil) olan hissəni verir; `a` buraxılsa başlanğıcdan, `b` buraxılsa sona qədər götürür. 4) Metodlar mətni dəyişmir, yeni mətn qaytarır: `s.upper()`, `s.lower()`, `s.strip()` (baş və sondakı boşluqları silir), `s.replace(köhnə, yeni)`. Qaytarılan nəticəni dəyişənə yazmasanız itir. 5) `\"@\" in email` — `True` və ya `False` verir (mətnin içində həmin hissə varmı). 6) f-string (Python 3.6+): mətnin qarşısına `f` qoyub dəyişənləri `{}` içində yazırıq: `f\"Salam, {ad}!\"`."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('c351cda5-520e-4d51-8342-44119005eb74', '7c1394dc-7b6f-4279-83d0-20c92fb3c986', 'az', 'code', 7, 'Əsas sintaksis', '{"language":"python","filename":"sintaksis_metn.py","code":"metn = \"Python\"\nprint(len(metn))\nprint(metn[0])\nprint(metn[-1])\nprint(metn[1:4])\nprint(metn.upper())","expected_output":"6\nP\nn\nyth\nPYTHON"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('ef0449bd-d069-4143-852f-4bf436adf4c1', '7c1394dc-7b6f-4279-83d0-20c92fb3c986', 'az', 'code', 8, 'Nümunə 1: uzunluq və indeks', '{"language":"python","filename":"indeks.py","code":"soz = \"Python\"\nprint(len(soz))\nprint(soz[0])\nprint(soz[5])\nprint(soz[-1])","expected_output":"6\nP\nn\nn"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('9f3cfb8e-cb89-4380-8424-55c464075a2f', '7c1394dc-7b6f-4279-83d0-20c92fb3c986', 'az', 'explanation', 9, 'Sətir-sətir izah və İcra addımları', '{"text":"`\"Python\"` mətninin simvolları və indeksləri: P(0) y(1) t(2) h(3) o(4) n(5).","steps":[{"line":1,"note":"`soz` dəyişəninə `\"Python\"` yazılır."},{"line":2,"note":"`len(soz)` simvolları sayır: 6. Ekrana `6` çıxır."},{"line":3,"note":"`soz[0]` — 0-cı indeks, yəni birinci simvol: `P`."},{"line":4,"note":"`soz[5]` — son simvol (6 simvol var, ona görə son indeks 5-dir): `n`."},{"line":5,"note":"`soz[-1]` — sondan birinci simvol: yenə `n`. Sonuncunu tapmaq üçün uzunluğu bilmək lazım deyil."}]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('3285cf31-4421-4b84-860c-83559aab3e58', '7c1394dc-7b6f-4279-83d0-20c92fb3c986', 'az', 'code', 10, 'Nümunə 2: dilimləmə', '{"language":"python","filename":"dilim.py","code":"soz = \"Kodera\"\nprint(soz[0:3])\nprint(soz[3:])\nprint(soz[:2])\nprint(soz[1:4])","expected_output":"Kod\nera\nKo\node"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('a3b976e6-dab7-40b8-8e77-1db5ae8e607f', '7c1394dc-7b6f-4279-83d0-20c92fb3c986', 'az', 'explanation', 11, 'Sətir-sətir izah və İcra addımları', '{"text":"`K(0) o(1) d(2) e(3) r(4) a(5)`. Dilimdə sağ sərhəd daxil olmur.","steps":[{"line":2,"note":"`soz[0:3]` — 0, 1, 2 indeksli simvollar (3 daxil deyil): `Kod`."},{"line":3,"note":"`soz[3:]` — 3-cü indeksdən sona qədər: `era`."},{"line":4,"note":"`soz[:2]` — başlanğıcdan 2-yə qədər (2 daxil deyil): `Ko`."},{"line":5,"note":"`soz[1:4]` — 1, 2, 3 indeksli simvollar: `ode`."}]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('dd26f84e-8b5b-4d3e-80dc-9f582857e868', '7c1394dc-7b6f-4279-83d0-20c92fb3c986', 'az', 'code', 12, 'Nümunə 3: metodlar və nəticənin saxlanması', '{"language":"python","filename":"metodlar.py","code":"ad = \"  aYsEl  \"\nprint(len(ad))\ntemiz = ad.strip()\nprint(temiz)\nprint(temiz.lower())\nprint(temiz.upper())\nprint(\"salam dünya\".replace(\"dünya\", \"Kodera\"))\nprint(ad)","expected_output":"9\naYsEl\naysel\nAYSEL\nsalam Kodera\n  aYsEl  "}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('9567757c-54b0-4e9f-8dc5-0217ad600646', '7c1394dc-7b6f-4279-83d0-20c92fb3c986', 'az', 'explanation', 13, 'Sətir-sətir izah və İcra addımları', '{"text":"Metodlar mətni dəyişmir, yeni mətn qaytarır. Sonuncu sətir bunu sübut edir.","steps":[{"line":2,"note":"Başda 2, sonda 2 boşluq və 5 hərf var: `2 + 5 + 2 = 9`."},{"line":3,"note":"`strip()` baş və sondakı boşluqları silir və YENİ mətn qaytarır. Biz onu `temiz`-ə yazırıq."},{"line":5,"note":"`lower()` bütün hərfləri kiçik edir: `aysel`."},{"line":6,"note":"`upper()` bütün hərfləri böyük edir: `AYSEL`."},{"line":7,"note":"`replace` mətnin içində `dünya` sözünü `Kodera` ilə əvəz edir."},{"line":8,"note":"`ad` dəyişməyib: hələ də boşluqlu və qarışıq hərflidir. Metodlar köhnə mətni dəyişmir."}]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('f6b40303-7e29-4a45-85e9-047c23807d7e', '7c1394dc-7b6f-4279-83d0-20c92fb3c986', 'az', 'code', 14, 'Nümunə 4: in və f-string', '{"language":"python","filename":"in_fstring.py","code":"email = \"aysel@mail.az\"\nprint(\"@\" in email)\nprint(\"#\" in email)\nad = \"Aysel\"\nyas = 19\nprint(f\"{ad} {yas} yaşındadır.\")\nprint(f\"{ad.upper()} gələn il {yas + 1} yaşında olacaq.\")","expected_output":"True\nFalse\nAysel 19 yaşındadır.\nAYSEL gələn il 20 yaşında olacaq."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('24497886-0287-4b12-8c72-1649aea916d7', '7c1394dc-7b6f-4279-83d0-20c92fb3c986', 'az', 'explanation', 15, 'Sətir-sətir izah və İcra addımları', '{"text":"f-string mətni `+` ilə birləşdirməkdən daha rahatdır: ədədi `str()` ilə çevirmək lazım olmur.","steps":[{"line":2,"note":"`\"@\" in email` — email mətnində `@` var, nəticə `True`."},{"line":3,"note":"`#` yoxdur, nəticə `False`."},{"line":6,"note":"`f\"...\"` içində `{ad}` və `{yas}` yerinə dəyişənlərin dəyərləri yazılır. `yas` ədəd olsa da çevirməyə ehtiyac yoxdur."},{"line":7,"note":"Fiqurlu mötərizənin içində ifadə də yaza bilərik: `ad.upper()` və `yas + 1` əvvəl hesablanır, sonra mətnə yazılır."}]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('ec01feae-d94a-4318-8f9e-3454868cbd57', '7c1394dc-7b6f-4279-83d0-20c92fb3c986', 'az', 'note', 16, 'Python versiyası haqqında', '{"text":"f-string Python 3.6-dan işləyir. Bu kursda Python 3.12 istifadə olunur. Köhnə kodlarda `\"%s\" % ad` və `.format()` kimi üsullara rast gələ bilərsiniz — onlar da işləyir, amma yeni kodda f-string üstün tutulur."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('7a70f359-d6f6-47f1-8747-49f515218f2f', '7c1394dc-7b6f-4279-83d0-20c92fb3c986', 'az', 'note', 17, 'Mətnin içində boşluq da simvoldur', '{"text":"`len(\"a b\")` nəticəsi `3`-dür: `a`, boşluq və `b`. Parol uzunluğunu yoxlayanda bunu nəzərə alın."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('0935d9e4-a1bf-43c0-87b6-93212168ffbb', '7c1394dc-7b6f-4279-83d0-20c92fb3c986', 'az', 'warning', 18, 'Xəta 1: mövcud olmayan indeks (IndexError)', '{"text":"6 simvollu mətndə `soz[6]` yazmaq.","common_mistake":"soz = \"Python\"\nprint(soz[6])","why_it_happens":"Saymağa 0-dan başladığımız üçün 6 simvollu mətnin indekslər 0-dan 5-ə qədərdir. 6-cı indeks mövcud deyil. Sonuncu simvol üçün `soz[-1]` və ya `soz[len(soz) - 1]` yazın.","corrected_code":"soz = \"Python\"\nprint(soz[5])\nprint(soz[-1])","expected_error":"IndexError"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('f35774a7-9a26-4d58-85f4-3a8d258d4e78', '7c1394dc-7b6f-4279-83d0-20c92fb3c986', 'az', 'warning', 19, 'Xəta 2: mətnin içindəki hərfi dəyişmək (TypeError)', '{"text":"Mətnin birinci hərfini yerində dəyişməyə çalışmaq.","common_mistake":"soz = \"salam\"\nsoz[0] = \"S\"","why_it_happens":"Mətn dəyişməzdir. Python mətnin içindəki simvolu yerində dəyişməyə icazə vermir. Əvəzinə dəyişdirilmiş yeni mətn yaradıb dəyişənə yazırıq.","corrected_code":"soz = \"salam\"\nsoz = \"S\" + soz[1:]\nprint(soz)","expected_error":"TypeError"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('21532914-5d3e-4e18-8d64-52cf246dfdb1', '7c1394dc-7b6f-4279-83d0-20c92fb3c986', 'az', 'warning', 20, 'Xəta 3: metodun nəticəsini saxlamamaq', '{"text":"Xəta mesajı çıxmır, amma nəticə düzgün deyil: `strip()` çağırıldı, amma istifadə edilmədi.","common_mistake":"ad = \"  Aysel  \"\nad.strip()\nprint(len(ad))","why_it_happens":"`strip()` yeni mətn qaytarır, `ad`-ı dəyişmir. Qaytarılan mətn heç yerə yazılmadığı üçün itir. `ad` hələ də boşluqludur və `len(ad)` 9 çıxır (5 yox).","corrected_code":"ad = \"  Aysel  \"\nad = ad.strip()\nprint(len(ad))"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('1e103504-a141-4063-8e32-588800b60564', '7c1394dc-7b6f-4279-83d0-20c92fb3c986', 'az', 'warning', 21, 'Xəta 4: f hərfini unutmaq', '{"text":"`f` olmadan fiqurlu mötərizə sadəcə mətn kimi çap olunur.","common_mistake":"ad = \"Aysel\"\nprint(\"Salam, {ad}!\")","why_it_happens":"Python yalnız `f` ilə başlayan mətndə `{...}` içini dəyişənin dəyəri ilə əvəz edir. Adi mətndə `{ad}` olduğu kimi qalır.","corrected_code":"ad = \"Aysel\"\nprint(f\"Salam, {ad}!\")"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('ca2648c7-09ff-4f63-881a-58bed66eb5ea', '7c1394dc-7b6f-4279-83d0-20c92fb3c986', 'az', 'exercise', 22, 'Praktik Tapşırıq: Birinci hərf, sonuncu hərf, uzunluq', '{"display_mode":"inline"}'::jsonb, 'a3548b3c-cb30-471f-8d7d-7c7c2112f0e2', NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('664ab724-5bda-4a87-8265-70525b711572', '7c1394dc-7b6f-4279-83d0-20c92fb3c986', 'az', 'explanation', 23, 'Həll və izah: Birinci hərf, sonuncu hərf, uzunluq', '{"text":"Əvvəlcə tapşırığı özün həll etməyə çalış. Ancaq ilişəndə və ya yoxlamaq istəyəndə aşağıdakı həllə bax.","language":"python","reveal_title":"Həlli və izahı göstər","reveal_code":"soz = input()\nprint(soz[0])\nprint(soz[-1])\nprint(len(soz))","reveal_explanation":"Birinci hərf üçün indeks `0`, sonuncu hərf üçün `-1` istifadə olunur ki, uzunluğu əvvəlcədən bilmək lazım olmasın. `len(soz)` simvol sayını verir. `Kodera` üçün: `K`, `a`, `6`.","verify_stdin":"Kodera"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('397a4d20-0b97-4f86-81f1-af99fb507ab7', '7c1394dc-7b6f-4279-83d0-20c92fb3c986', 'az', 'exercise', 24, 'Praktik Tapşırıq: Adı səliqəyə sal', '{"display_mode":"inline"}'::jsonb, 'f8f27bed-d88e-48a0-8fcb-0e1c9bc4484f', NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('8f6cc5bc-fc4c-4b2c-82d2-17ec416da58d', '7c1394dc-7b6f-4279-83d0-20c92fb3c986', 'az', 'explanation', 25, 'Həll və izah: Adı səliqəyə sal', '{"text":"Əvvəlcə tapşırığı özün həll etməyə çalış. Ancaq ilişəndə və ya yoxlamaq istəyəndə aşağıdakı həllə bax.","language":"python","reveal_title":"Həlli və izahı göstər","reveal_code":"ad = input()\nad = ad.strip()\nduzgun_ad = ad[0].upper() + ad[1:].lower()\nprint(duzgun_ad)","reveal_explanation":"Əvvəl `strip()` ilə boşluqlar silinir və nəticə yenə `ad`-a yazılır (metod nəticəsini saxlamaq lazımdır). Sonra `ad[0].upper()` birinci hərfi böyüdür, `ad[1:].lower()` qalan hissəni (1-ci indeksdən sona) kiçildir. İki hissə `+` ilə birləşdirilir. Dərsdə öyrəndiyiniz üç vasitə birləşir: `strip`, indeks və dilimləmə.","verify_stdin":"  eLNUR  "}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('41638918-2f43-41f3-8a1d-6b4e03477c10', '7c1394dc-7b6f-4279-83d0-20c92fb3c986', 'az', 'exercise', 26, 'Praktik Tapşırıq: Tarixi hissələrə ayır', '{"display_mode":"inline"}'::jsonb, '50ae5767-cb36-4ee3-8dc9-a75ad9b4963d', NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('7f55386d-11bf-46a6-83a7-bc43bd95964b', '7c1394dc-7b6f-4279-83d0-20c92fb3c986', 'az', 'explanation', 27, 'Həll və izah: Tarixi hissələrə ayır', '{"text":"Əvvəlcə tapşırığı özün həll etməyə çalış. Ancaq ilişəndə və ya yoxlamaq istəyəndə aşağıdakı həllə bax.","language":"python","reveal_title":"Həlli və izahı göstər","reveal_code":"tarix = input()\ngun = tarix[0:2]\nay = tarix[3:5]\nil = tarix[6:]\nprint(f\"Gün: {gun}, Ay: {ay}, İl: {il}\")","reveal_explanation":"`27.11.2026` simvolları: indeks 0-1 gün (`27`), 2 nöqtə, 3-4 ay (`11`), 5 nöqtə, 6-9 il. Buna görə `tarix[0:2]`, `tarix[3:5]`, `tarix[6:]`. Sağ sərhəd daxil olmadığı üçün `[0:2]` 0 və 1 indekslərini götürür. Nəticə f-string ilə düzülür. Burada indekslərin kağız üzərində yazılması məsələni asanlaşdırır.","verify_stdin":"27.11.2026"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('27a99c10-ad2f-44ba-8bf2-36061c719f96', '7c1394dc-7b6f-4279-83d0-20c92fb3c986', 'az', 'explanation', 28, 'Çətinlik: Baş hərflər (inisiallar)', '{"text":"İstifadəçidən əvvəl adını, sonra soyadını oxuyun (hərflər kiçik də ola bilər). Ekrana baş hərfləri böyük və nöqtə ilə çap edin: `aysel` və `məmmədova` üçün `A.M.`. Düşünün: birinci hərfi necə götürürsünüz? Böyük hərfə necə çevirirsiniz? Nöqtələri hara qoyursunuz? Müxtəlif ad və soyadlarla yoxlayın.","language":"python","reveal_title":"Əvvəlcə özün cəhd et — Nümunə həlli və izahı göstər","reveal_code":"ad = input()\nsoyad = input()\nprint(ad[0].upper() + \".\" + soyad[0].upper() + \".\")","verify_stdin":"aysel\nməmmədova","reveal_explanation":"`ad[0]` adın birinci hərfidir, `.upper()` onu böyüdür. Soyad üçün də eyni. Sonra dörd hissə `+` ilə birləşdirilir: böyük hərf, nöqtə, böyük hərf, nöqtə. Alternativ olaraq f-string yaza bilərsiniz: `print(f\"{ad[0].upper()}.{soyad[0].upper()}.\")`. Test: `orxan` və `əliyev` üçün `O.Ə.` çıxır — Python azərbaycan hərflərini də düzgün böyüdür."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('0abfcfd8-6fb6-4f21-804e-8144d79300bb', '7c1394dc-7b6f-4279-83d0-20c92fb3c986', 'az', 'quiz', 29, '3.1 Bilik yoxlaması: mətnlər', '{"display_mode":"inline"}'::jsonb, NULL, '01d5895d-e1a3-45df-872d-bdeebc8921d4', true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('9dd964a3-bda8-45cf-8eb3-ffda20cbb9a0', '7c1394dc-7b6f-4279-83d0-20c92fb3c986', 'az', 'summary', 30, 'Dərsin Xülasəsi', '{"key_takeaways":["İndeks 0-dan başlayır; `-1` sonuncu simvoldur.","`soz[a:b]` a-dan b-yə qədər götürür, b daxil deyil.","Metodlar mətni dəyişmir, yeni mətn qaytarır: nəticəni dəyişənə yazın.","Mətn dəyişməzdir: `soz[0] = \"S\"` xəta verir.","f-string: `f\"Salam, {ad}!\"` — dəyişənləri mətnə rahat yerləşdirir."],"completion_criteria":["Bir sözün istənilən simvoluna indekslə çata bilirəm","Dilimləmənin sağ sərhədinin daxil olmadığını bilirəm","`strip()`, `lower()`, `upper()` nəticəsini dəyişənə yazmağın vacibliyini bilirəm"],"next_step_hint":"Növbəti dərsdə `in` və müqayisələrin nəticəsi olan `True` / `False` dəyərlərini dərindən öyrənəcək, `and`, `or`, `not` ilə şərtləri birləşdirəcəyik. Parol və ad yoxlamaları üçün məhz bu lazımdır."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('0e1e2aa4-2439-4ec8-8dea-a7e4f07f5d24', '00b379dd-9c3a-4f8b-81e4-ab6bc77b18f7', 'az', 'paragraph', 1, 'Niyə bu mövzunu öyrənirik?', '{"text":"Real qərarlar nadir hallarda tək şərtlə verilir: \"18 yaşdan böyük VƏ bileti var\", \"istifadəçi adı admin VƏ ya moderator\". Şərtləri birləşdirməyi bilməsəniz çox şeyi ya uzun yazmalı, ya da düzgün yaza bilməyəcəksiniz.","objectives":["`bool` növünü və onun yalnız iki dəyər (`True`, `False`) aldığını bilmək","Ədəd və mətn müqayisələrinin nəticəsini proqnozlaşdırmaq","`and`, `or`, `not` operatorlarının nə vaxt `True` verdiyini izah etmək","Əməliyyat sırasını (`not` → `and` → `or`) bilmək və mötərizə ilə dəqiqləşdirmək","`18 <= yas < 65` kimi zəncirvari müqayisə yazmaq","`yas == 18 or 20` kimi tipik məntiq xətasını tanımaq"],"prerequisites":["Dərs 2.3: müqayisə işarələri və `if`","Dərs 3.1: mətn müqayisəsi və `in`"]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('14536f02-ae63-45eb-81b7-b24ca7d218a8', '00b379dd-9c3a-4f8b-81e4-ab6bc77b18f7', 'az', 'heading', 2, NULL, '{"level":2,"text":"Bool: yalnız iki cavab"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('3e48ea9e-4f33-4726-8867-0576f095d538', '00b379dd-9c3a-4f8b-81e4-ab6bc77b18f7', 'az', 'paragraph', 3, NULL, '{"text":"Müqayisə bir suala bənzəyir: \"yaş 18-dən böyükdürmü?\" Cavab yalnız ya **bəli** (`True`), ya **xeyr** (`False`)-dır. Bu iki dəyərə **bool** deyilir. Məntiqi operatorlar bu cavabları birləşdirir: `and` (VƏ) — hər ikisi doğru olmalıdır, `or` (VƏ YA) — ən azı biri doğru olmalıdır, `not` (DEYİL) — cavabı tərsinə çevirir."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('d0d271e9-3dd3-42f6-854d-b66d4372eea9', '00b379dd-9c3a-4f8b-81e4-ab6bc77b18f7', 'az', 'example', 4, 'Analogiya: kluba giriş', '{"scenario":"Klub girişi: \"yaşın 18+ OLSUN VƏ biletin OLSUN\" (`and`): ikisi də lazımdır. VIP qaydası: \"ya VIP kartın var, YA DA dəvətin var\" (`or`): biri kifayətdir. \"Qadağan edilmiş siyahıda DEYİLSƏN\" (`not`): siyahıda olmamaq lazımdır.","language":"python","walkthrough":"Analogiyada hər şərt insan dili ilə yazılıb. Python-da hər şərt tam müqayisə olmalıdır: `yas >= 18 and bileti_var`. Yarımçıq yazı (`yas >= 18 and < 65`) xətadır."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('efea4026-79dc-4b96-836c-9f3420160888', '00b379dd-9c3a-4f8b-81e4-ab6bc77b18f7', 'az', 'heading', 5, NULL, '{"level":2,"text":"Bool və məntiqi operatorların texniki qaydaları"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('968398be-8686-4392-8f5d-eca210cca1a4', '00b379dd-9c3a-4f8b-81e4-ab6bc77b18f7', 'az', 'paragraph', 6, NULL, '{"text":"`==`, `!=`, `<`, `>`, `<=`, `>=` müqayisələri `bool` qaytarır. Mətn müqayisəsi böyük/kiçik hərfə həssasdır: `\"a\" == \"A\"` `False`-dur. Fərqli növlər `==` ilə bərabər sayılmır: `5 == \"5\"` `False`-dur. `A and B` yalnız hər ikisi `True` olanda `True`-dur. `A or B` yalnız hər ikisi `False` olanda `False`-dur. `not A` tərs dəyəri verir. Əməliyyat sırası: əvvəl müqayisələr, sonra `not`, sonra `and`, sonra `or`. Şübhə edəndə mötərizə qoyun. Python-da `18 <= yas < 65` yazmaq olar — bu \"yas 18 ilə 65 arasındadır\" mənasını verir. Xəbərdarlıq: `if` içində `0`, boş mətn `\"\"` kimi dəyərlər \"yalan\", digər ədəd və mətnlər \"doğru\" sayılır, buna görə `yas == 18 or 20` kimi yazılar həmişə doğru olur (aşağıda göstərilir)."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('3ee512d3-82e5-45c4-82e5-9814a6ccfbf3', '00b379dd-9c3a-4f8b-81e4-ab6bc77b18f7', 'az', 'code', 7, 'Əsas sintaksis', '{"language":"python","filename":"sintaksis_bool.py","code":"yas = 20\nbileti_var = True\nprint(yas >= 18 and bileti_var)\nprint(yas < 18 or bileti_var)\nprint(not bileti_var)","expected_output":"True\nTrue\nFalse"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('0d89e999-7154-46c0-8aae-3e895d548c14', '00b379dd-9c3a-4f8b-81e4-ab6bc77b18f7', 'az', 'code', 8, 'Nümunə 1: müqayisələr bool qaytarır', '{"language":"python","filename":"muqayiseler.py","code":"yas = 20\nprint(yas >= 18)\nprint(yas == 20)\nprint(yas != 20)\nprint(\"a\" == \"A\")\nprint(5 == \"5\")","expected_output":"True\nTrue\nFalse\nFalse\nFalse"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('9a7bed8f-17b9-4d86-8e72-b4693a51eee3', '00b379dd-9c3a-4f8b-81e4-ab6bc77b18f7', 'az', 'explanation', 9, 'Sətir-sətir izah və İcra addımları', '{"text":"Hər `print` bir suala `True` və ya `False` cavabı yazır.","steps":[{"line":2,"note":"`20 >= 18` doğrudur: `True`."},{"line":3,"note":"`20 == 20` doğrudur: `True`."},{"line":4,"note":"`20 != 20` yanlışdır (`!=` \"bərabər deyil\" deməkdir): `False`."},{"line":5,"note":"Mətnlərdə kiçik `a` ilə böyük `A` fərqlidir: `False`."},{"line":6,"note":"`5` ədəddir, `\"5\"` mətndir — növləri fərqli olduğu üçün bərabər deyil: `False`."}]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('8935c75a-cd83-4d22-8982-fec7d4fb0b4a', '00b379dd-9c3a-4f8b-81e4-ab6bc77b18f7', 'az', 'code', 10, 'Nümunə 2: and, or, not', '{"language":"python","filename":"and_or_not.py","code":"yas = 20\nbileti_var = True\nprint(yas >= 18 and bileti_var)\nprint(yas < 18 and bileti_var)\nprint(yas < 18 or bileti_var)\nprint(not bileti_var)","expected_output":"True\nFalse\nTrue\nFalse"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('2a7908e9-cd49-4a89-8738-d48ae3822cd2', '00b379dd-9c3a-4f8b-81e4-ab6bc77b18f7', 'az', 'explanation', 11, 'Sətir-sətir izah və İcra addımları', '{"text":"Hər ifadənin sol və sağ tərəfini ayrıca qiymətləndirin, sonra birləşdirin.","steps":[{"line":3,"note":"`yas >= 18` → `True`; `bileti_var` → `True`. `True and True` → `True`."},{"line":4,"note":"`yas < 18` → `False`. `False and True` → `False` (`and`-də biri yalan olsa, hamısı yalandır)."},{"line":5,"note":"`False or True` → `True` (`or`-da biri doğru olsa kifayətdir)."},{"line":6,"note":"`not True` → `False`."}]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('dea91b97-63aa-416e-8952-1c3bc25c4f71', '00b379dd-9c3a-4f8b-81e4-ab6bc77b18f7', 'az', 'code', 12, 'Nümunə 3: əməliyyat sırası və zəncirvari müqayisə', '{"language":"python","filename":"sira_zencir.py","code":"print(True or False and False)\nprint((True or False) and False)\nprint(not True or True)\nyas = 30\nprint(18 <= yas < 65)","expected_output":"True\nFalse\nTrue\nTrue"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('c1cbb826-912e-4d6a-8802-250d2305c9da', '00b379dd-9c3a-4f8b-81e4-ab6bc77b18f7', 'az', 'explanation', 13, 'Sətir-sətir izah və İcra addımları', '{"text":"`and` `or`-dan əvvəl hesablanır (vurmanın toplamadan əvvəl hesablanması kimi).","steps":[{"line":1,"note":"Əvvəl `False and False` → `False`. Sonra `True or False` → `True`."},{"line":2,"note":"Mötərizə sırası dəyişir: `(True or False)` → `True`, sonra `True and False` → `False`."},{"line":3,"note":"`not` əvvəl: `not True` → `False`. Sonra `False or True` → `True`."},{"line":5,"note":"`18 <= yas < 65` iki şərtin birləşməsidir: `18 <= 30` və `30 < 65`, hər ikisi doğrudur: `True`."}]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('d640350e-4513-411c-8c3f-8fbaa255108d', '00b379dd-9c3a-4f8b-81e4-ab6bc77b18f7', 'az', 'code', 14, 'Nümunə 4: if içində məntiqi operatorlar', '{"language":"python","filename":"gezinti.py","code":"temp = 22\nyagis = False\nif temp >= 20 and not yagis:\n    print(\"Gəzintiyə çıx\")\nelse:\n    print(\"Evdə qal\")","expected_output":"Gəzintiyə çıx"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('178f5b50-d46d-4860-837e-086727092352', '00b379dd-9c3a-4f8b-81e4-ab6bc77b18f7', 'az', 'explanation', 15, 'Sətir-sətir izah və İcra addımları', '{"text":"Şərti hissə-hissə qiymətləndirək.","steps":[{"line":3,"note":"`temp >= 20` → `True`. `not yagis` → `not False` → `True`. `True and True` → `True`, ona görə `if` bloku işləyir."},{"line":4,"note":"Ekrana `Gəzintiyə çıx` çıxır."},{"line":5,"note":"`else` bloku atlanır."}]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('b7573498-cd15-488d-8dd7-c70239afa38f', '00b379dd-9c3a-4f8b-81e4-ab6bc77b18f7', 'az', 'note', 16, 'Həqiqət cədvəli', '{"text":"`and`: True and True → True; True and False → False; False and True → False; False and False → False.\n`or`: True or True → True; True or False → True; False or True → True; False or False → False.\n`not`: not True → False; not False → True."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('a909bef4-08d0-47b2-80cd-fb8ae6abef5d', '00b379dd-9c3a-4f8b-81e4-ab6bc77b18f7', 'az', 'warning', 17, 'Xəta 1: yarımçıq müqayisə (SyntaxError)', '{"text":"`and`-dən sonra müqayisənin yalnız yarısını yazmaq.","common_mistake":"yas = 30\nif yas >= 18 and < 65:\n    print(\"Uyğundur\")","why_it_happens":"Hər tərəfdə tam müqayisə olmalıdır. `< 65` özbaşına başa düşülmür, çünki hansı dəyişənin 65-dən kiçik olduğu bilinmir.","corrected_code":"yas = 30\nif yas >= 18 and yas < 65:\n    print(\"Uyğundur\")\nif 18 <= yas < 65:\n    print(\"Eyni nəticə\")","expected_error":"SyntaxError"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('d48413fe-c912-4a02-8ca2-5c7042ace4ad', '00b379dd-9c3a-4f8b-81e4-ab6bc77b18f7', 'az', 'warning', 18, 'Xəta 2: yas == 18 or 20 həmişə doğrudur', '{"text":"Xəta mesajı yoxdur, proqram işləyir, amma `yas` 30 olduqda da \"18 və ya 20\" yazır.","common_mistake":"yas = 30\nif yas == 18 or 20:\n    print(\"18 və ya 20 yaş\")","why_it_happens":"`or` iki tam müqayisəni birləşdirir. Sağ tərəfdə sadəcə `20` yazılıb — bu müqayisə deyil, ədəddir. Python şərtdə 0-dan fərqli ədədi \"doğru\" sayır, ona görə `yas == 18 or 20` həmişə doğrudur.","corrected_code":"yas = 30\nif yas == 18 or yas == 20:\n    print(\"18 və ya 20 yaş\")\nelse:\n    print(\"Başqa yaş\")"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('05d01c92-7893-48ac-8667-77c7e8617617', '00b379dd-9c3a-4f8b-81e4-ab6bc77b18f7', 'az', 'warning', 19, 'Xəta 3: input() mətnini ədədlə müqayisə etmək (TypeError)', '{"text":"`input()` mətn qaytarır, mətni ədədlə `>=` ilə müqayisə etmək olmaz.","common_mistake":"yas = input(\"Yaş: \")\nif yas >= 18:\n    print(\"Böyüksünüz\")","why_it_happens":"`yas` mətndir (`\"20\"`), `18` ədəddir. Python mətnlə ədədin böyük-kiçikliyini müqayisə edə bilmir. Əvvəl `int()` ilə çevirmək lazımdır.","corrected_code":"yas = int(input(\"Yaş: \"))\nif yas >= 18:\n    print(\"Böyüksünüz\")","expected_error":"TypeError","verify_stdin":"20"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('641eb0f5-931c-4a8d-8e76-f912b284bbb2', '00b379dd-9c3a-4f8b-81e4-ab6bc77b18f7', 'az', 'warning', 20, 'Xəta 4: böyük/kiçik hərf fərqi', '{"text":"İstifadəçi `Bəli` yazır, kod isə `bəli` gözləyir. Xəta yoxdur, amma cavab yanlışdır.","common_mistake":"cavab = input(\"Razısınız? \")\nif cavab == \"bəli\":\n    print(\"Razılıq alındı\")\nelse:\n    print(\"Razılıq yoxdur\")","why_it_happens":"Mətn müqayisəsi böyük/kiçik hərfə həssasdır: `\"Bəli\" == \"bəli\"` `False`-dur. İstifadəçi cavabını müqayisədən əvvəl `lower()` ilə kiçik hərfə çevirmək lazımdır.","corrected_code":"cavab = input(\"Razısınız? \")\nif cavab.lower() == \"bəli\":\n    print(\"Razılıq alındı\")\nelse:\n    print(\"Razılıq yoxdur\")","verify_stdin":"Bəli"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('474090c9-b40c-48bb-8f95-cef500f7386b', '00b379dd-9c3a-4f8b-81e4-ab6bc77b18f7', 'az', 'exercise', 21, 'Praktik Tapşırıq: Ədəd 1-dən 100-ə qədərdirmi?', '{"display_mode":"inline"}'::jsonb, '1e3e8b60-8407-400e-8067-e7b2c73c8d71', NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('61d770a1-cad0-4c03-8b40-0e6afae28eb4', '00b379dd-9c3a-4f8b-81e4-ab6bc77b18f7', 'az', 'explanation', 22, 'Həll və izah: Ədəd 1-dən 100-ə qədərdirmi?', '{"text":"Əvvəlcə tapşırığı özün həll etməyə çalış. Ancaq ilişəndə və ya yoxlamaq istəyəndə aşağıdakı həllə bax.","language":"python","reveal_title":"Həlli və izahı göstər","reveal_code":"n = int(input())\nprint(1 <= n <= 100)","reveal_explanation":"`1 <= n <= 100` zəncirvari müqayisədir: eyni zamanda `1 <= n` və `n <= 100` olmalıdır. Nəticə bool olduğu üçün birbaşa `print` ilə çap edilir. Sərhəd testləri: `1` və `100` daxildir (`<=`), `0` və `101` isə yox. Eyni şeyi `n >= 1 and n <= 100` ilə də yaza bilərdiniz.","verify_stdin":"50"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('7b54152a-3e29-46ac-8a75-a85c8b60e468', '00b379dd-9c3a-4f8b-81e4-ab6bc77b18f7', 'az', 'exercise', 23, 'Praktik Tapşırıq: Uzun il, yoxsa adi il?', '{"display_mode":"inline"}'::jsonb, 'dd6ce3bc-f55a-403f-80d9-fa1fe44625a4', NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('a411b474-4f1c-4f7a-80ed-5a12fa118dd8', '00b379dd-9c3a-4f8b-81e4-ab6bc77b18f7', 'az', 'explanation', 24, 'Həll və izah: Uzun il, yoxsa adi il?', '{"text":"Əvvəlcə tapşırığı özün həll etməyə çalış. Ancaq ilişəndə və ya yoxlamaq istəyəndə aşağıdakı həllə bax.","language":"python","reveal_title":"Həlli və izahı göstər","reveal_code":"il = int(input())\nif il % 4 == 0 and (il % 100 != 0 or il % 400 == 0):\n    print(\"Uzun il\")\nelse:\n    print(\"Adi il\")","reveal_explanation":"Bölünməni `%` ilə yoxlayırıq: `il % 4 == 0` — 4-ə qalıqsız bölünür. Mötərizə vacibdir: `(il % 100 != 0 or il % 400 == 0)` birlikdə qiymətləndirilir. Mötərizəsiz yazsanız `and` əvvəl hesablanar və məna dəyişər. Yoxlama: 1900 — 4-ə bölünür, amma 100-ə də bölünür və 400-ə bölünmür, mötərizənin içi `False` olur → Adi il. 2000 — 400-ə bölünür → Uzun il.","verify_stdin":"2024"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('ab82aeb4-0ea6-4c77-8651-2394834d9d31', '00b379dd-9c3a-4f8b-81e4-ab6bc77b18f7', 'az', 'exercise', 25, 'Praktik Tapşırıq: Üçbucaq mümkündürmü?', '{"display_mode":"inline"}'::jsonb, '4702bd51-a6ee-40aa-86c4-c75dabc86733', NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('8831e6bc-7dea-4383-8a9b-9190ca48b544', '00b379dd-9c3a-4f8b-81e4-ab6bc77b18f7', 'az', 'explanation', 26, 'Həll və izah: Üçbucaq mümkündürmü?', '{"text":"Əvvəlcə tapşırığı özün həll etməyə çalış. Ancaq ilişəndə və ya yoxlamaq istəyəndə aşağıdakı həllə bax.","language":"python","reveal_title":"Həlli və izahı göstər","reveal_code":"a = int(input())\nb = int(input())\nc = int(input())\nif a + b > c and a + c > b and b + c > a:\n    print(\"Üçbucaq mümkündür\")\nelse:\n    print(\"Üçbucaq mümkün deyil\")","reveal_explanation":"Üç ayrı şərt eyni anda doğru olmalıdır, ona görə `and` ilə birləşdirilir. Tək bir şərt kifayət deyil: `1, 2, 3` üçün `1 + 2 > 3` yalandır (3 > 3 deyil), yəni üçbucaq alınmır. Sərhəd halı olan `1, 2, 3` xüsusilə vacibdir: böyük `>` işarəsi düz xətt alınan halı rədd edir.","verify_stdin":"3\n4\n5"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('0b104585-6497-4ef9-832a-4ad45c32d81e', '00b379dd-9c3a-4f8b-81e4-ab6bc77b18f7', 'az', 'explanation', 27, 'Çətinlik: Giriş yoxlayıcısı', '{"text":"İstifadəçi adı və parol oxuyun. İstifadəçi adı (boşluqlar silindikdən və kiçik hərfə çevrildikdən sonra) `admin` olarsa VƏ parol dəqiq `1234` olarsa `Xoş gəldin`, əks halda `Giriş rədd edildi` çap edin. Düşünün: adı necə normallaşdırırsınız? Parolu da kiçik hərfə çevirmək düzgündürmü? Niyə?","language":"python","reveal_title":"Əvvəlcə özün cəhd et — Nümunə həlli və izahı göstər","reveal_code":"ad = input()\nparol = input()\nif ad.strip().lower() == \"admin\" and parol == \"1234\":\n    print(\"Xoş gəldin\")\nelse:\n    print(\"Giriş rədd edildi\")","verify_stdin":"  Admin \n1234","reveal_explanation":"Ad üçün `strip()` və `lower()` zəncirvari çağırılır: əvvəl boşluqlar silinir, sonra hərflər kiçildilir. `\"  Admin \"` → `\"admin\"`. Parolu isə normallaşdırmırıq: parol böyük/kiçik hərfə həssas olmalıdır, əks halda `ABC` və `abc` eyni parol sayılar və təhlükəsizlik zəifləyər. `and` iki şərtin hər ikisini tələb edir."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('dcf5c8be-c889-4665-821e-e844b2402528', '00b379dd-9c3a-4f8b-81e4-ab6bc77b18f7', 'az', 'quiz', 28, '3.2 Bilik yoxlaması: məntiq', '{"display_mode":"inline"}'::jsonb, NULL, 'e2e1dd69-d5f8-4793-89d8-ba05c9844984', true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('5e9e86fd-88fe-4e22-8ab2-13ce38f261ad', '00b379dd-9c3a-4f8b-81e4-ab6bc77b18f7', 'az', 'summary', 29, 'Dərsin Xülasəsi', '{"key_takeaways":["Müqayisələr `True` və ya `False` (`bool`) qaytarır.","`and` — hər ikisi doğru; `or` — ən azı biri doğru; `not` — tərsinə çevirir.","Sıra: müqayisələr → `not` → `and` → `or`. Şübhədə mötərizə qoyun.","Hər tərəfdə tam müqayisə yazın: `yas == 18 or yas == 20`.","İstifadəçi mətnini müqayisədən əvvəl lazım olsa `strip()` və `lower()` ilə normallaşdırın."],"completion_criteria":["`and`, `or`, `not` nəticələrini kağız üzərində hesablaya bilirəm","`yas == 18 or 20` xətasının nə üçün baş verdiyini izah edə bilirəm","Mürəkkəb şərti mötərizə ilə düzgün yaza bilirəm"],"next_step_hint":"Növbəti dərsdə şərtləri bir-birinin içinə yerləşdirməyi (daxili şərtlər) və `if/elif` zəncirində şərtlərin sırasını necə düzgün seçməyi öyrənəcəyik."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('59405522-3063-4d71-8f16-472b811367ba', 'f0deb767-b5f8-4df6-8c2e-89a0cb9ca019', 'az', 'paragraph', 1, 'Niyə bu mövzunu öyrənirik?', '{"text":"Real qərarlar pilləlidir: əvvəl PIN-i yoxlayırsınız, PIN düzgündürsə balansı yoxlayırsınız. Hər pillənin ayrı cavabı var. Bunu yazmaq üçün şərtin içində şərt (daxili şərt) lazımdır.","objectives":["Daxili (nested) `if` yazmaq və hansı `else`-in hansı `if`-ə aid olduğunu görmək","Daxili `if` ilə `and`-in nə vaxt eyni, nə vaxt fərqli nəticə verdiyini bilmək","Ayrı `if`-lər ilə `if/elif/else` zəncirinin fərqini izah etmək","Şərtləri düzgün sırada yazmaq","Məsələni şərt cədvəli ilə planlaşdırmaq"],"prerequisites":["Dərs 2.3: `if`, `elif`, `else` və 4 boşluqlu blok","Dərs 3.2: `and`, `or`, `not`"]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('97f5106f-f524-472d-8be7-95f57405921f', 'f0deb767-b5f8-4df6-8c2e-89a0cb9ca019', 'az', 'heading', 2, NULL, '{"level":2,"text":"Şərtin içində şərt"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('793b8530-e950-4c5f-8fc8-d9698cc414a7', 'f0deb767-b5f8-4df6-8c2e-89a0cb9ca019', 'az', 'paragraph', 3, NULL, '{"text":"Bəzi qərarlar bir neçə pillədən ibarətdir. Məsələn bankomatda əvvəl **PIN düzgündürmü?** — düzgündürsə, sonra **balans kifayətdirmi?** Birinci sualın cavabı \"xeyr\" olarsa, ikinci sualı verməyin mənası yoxdur. Python-da bunu `if`-in içinə başqa `if` yazaraq edirik. Buna **daxili şərt** (nested if) deyilir. Daxili blok daha çox içəridən (8 boşluq) yazılır."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('742c1b2d-22ad-4bec-82f4-eea5833c1ad8', 'f0deb767-b5f8-4df6-8c2e-89a0cb9ca019', 'az', 'example', 4, 'Analogiya: hava limanında yoxlama', '{"scenario":"Əvvəl pasportunuz yoxlanır. Pasport düzgün deyilsə, daha irəli keçmirsiniz. Pasport düzgündürsə, sonra bilet yoxlanır. Bilet də düzgündürsə, təyyarəyə minirsiniz. Hər yoxlama əvvəlkinin içindədir.","language":"python","walkthrough":"Analogiyada yoxlamalar ardıcıl baş verir. Python-da isə daxili `if` yalnız xarici şərt `True` olduqda belə yoxlanılır; xarici şərt `False` olarsa daxili şərt heç hesablanmır."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('2296f0ea-ce28-4ae7-8a7f-63402d2748ce', 'f0deb767-b5f8-4df6-8c2e-89a0cb9ca019', 'az', 'heading', 5, NULL, '{"level":2,"text":"Daxili şərtlər Python-da necə işləyir?"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('629773a2-4907-411e-8b68-483f46365006', 'f0deb767-b5f8-4df6-8c2e-89a0cb9ca019', 'az', 'paragraph', 6, NULL, '{"text":"Daxili `if` xarici `if` blokunun içində, daha çox içəridən yazılır. Python blokları yalnız içəri yazılış səviyyəsinə görə ayırır. Hər `else` və `elif` özündən əvvəl eyni səviyyədə yazılmış ən yaxın `if`-ə aiddir; buna görə `else`-in boşluq sayı çox vacibdir. Əgər yalnız iki şərtin hər ikisi doğru olanda nə isə etmək lazımdırsa, daxili `if` əvəzinə `if A and B:` yazmaq olar — nəticə eynidir. Amma hər şərtin pozulması üçün AYRI mesaj lazımdırsa (PIN səhvdir / balans yoxdur), daxili `if` və ya `elif` zənciri daha uyğundur. `if/elif/else` zəncirində isə Python yuxarıdan aşağı yoxlayır, ilk `True` şərtin blokunu işlədir və qalanını atlayır. Ayrı yazılmış `if`-lər isə hər biri müstəqil yoxlanır."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('e5e5f21d-ce10-4b8e-820f-2b1757b6026d', 'f0deb767-b5f8-4df6-8c2e-89a0cb9ca019', 'az', 'code', 7, 'Daxili şərtin sintaksisi', '{"language":"python","filename":"sintaksis_daxili.py","code":"yas = 20\nbilet_var = True\nif yas >= 18:\n    if bilet_var:\n        print(\"Daxil ola bilərsiniz\")\n    else:\n        print(\"Bilet alın\")\nelse:\n    print(\"18 yaşdan kiçiklər daxil ola bilməz\")","expected_output":"Daxil ola bilərsiniz"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('bc6594ad-a72b-46cf-8b24-cebee11f76b6', 'f0deb767-b5f8-4df6-8c2e-89a0cb9ca019', 'az', 'code', 8, 'Nümunə 1: daxili şərt addım-addım', '{"language":"python","filename":"daxili_1.py","code":"yas = 20\nbilet_var = False\nif yas >= 18:\n    if bilet_var:\n        print(\"Daxil ola bilərsiniz\")\n    else:\n        print(\"Bilet alın\")\nelse:\n    print(\"18 yaşdan kiçiklər daxil ola bilməz\")","expected_output":"Bilet alın"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('c0708beb-df9f-4ec2-840f-cad5a03d7e1a', 'f0deb767-b5f8-4df6-8c2e-89a0cb9ca019', 'az', 'explanation', 9, 'Sətir-sətir izah və İcra addımları', '{"text":"Burada bilet yoxdur. Python hansı yolla gedir?","steps":[{"line":3,"note":"`yas >= 18` → `True`. Xarici `if` bloku işləyir."},{"line":4,"note":"Daxili şərt: `bilet_var` → `False`. Daxili `if` bloku (5-ci sətir) atlanır."},{"line":6,"note":"Daxili `else` işləyir (4 boşluqla yazılıb, ona görə daxili `if`-ə aiddir): ekrana `Bilet alın` çıxır."},{"line":8,"note":"Xarici `else` atlanır, çünki xarici şərt `True` idi."}]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('241f5fab-8ae7-4e3c-8724-17cb56ac37a0', 'f0deb767-b5f8-4df6-8c2e-89a0cb9ca019', 'az', 'code', 10, 'Nümunə 2: ayrı if-lər və elif fərqi', '{"language":"python","filename":"if_elif_ferqi.py","code":"bal = 85\nprint(\"Ayrı if-lər:\")\nif bal >= 50:\n    print(\"Keçdi\")\nif bal >= 80:\n    print(\"Əla\")\nprint(\"if/elif:\")\nif bal >= 80:\n    print(\"Əla\")\nelif bal >= 50:\n    print(\"Keçdi\")","expected_output":"Ayrı if-lər:\nKeçdi\nƏla\nif/elif:\nƏla"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('33f40a94-efea-4908-8574-b64fb60d903b', 'f0deb767-b5f8-4df6-8c2e-89a0cb9ca019', 'az', 'explanation', 11, 'Sətir-sətir izah və İcra addımları', '{"text":"Eyni `bal` ilə iki yazılış fərqli nəticə verir.","steps":[{"line":3,"note":"Ayrı `if`: `85 >= 50` doğrudur, `Keçdi` yazılır."},{"line":5,"note":"Ayrı ikinci `if` müstəqil yoxlanır: `85 >= 80` doğrudur, `Əla` da yazılır. İki mesaj çıxdı."},{"line":8,"note":"`if/elif` zənciri: `85 >= 80` doğrudur, `Əla` yazılır."},{"line":10,"note":"`elif` yoxlanmır, çünki zəncirdə artıq bir blok işləyib. Yalnız bir mesaj çıxdı."}]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('9acce1c0-1153-4528-8112-b294b46ea90d', 'f0deb767-b5f8-4df6-8c2e-89a0cb9ca019', 'az', 'code', 12, 'Nümunə 3: qiymət pilləsi (elif zənciri)', '{"language":"python","filename":"qiymet.py","code":"bal = 85\nif bal >= 90:\n    qiymet = \"A\"\nelif bal >= 80:\n    qiymet = \"B\"\nelif bal >= 70:\n    qiymet = \"C\"\nelif bal >= 50:\n    qiymet = \"D\"\nelse:\n    qiymet = \"F\"\nprint(f\"Bal: {bal}, qiymət: {qiymet}\")","expected_output":"Bal: 85, qiymət: B"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('b9c7fd3b-9b61-4319-88ce-8143f8493cce', 'f0deb767-b5f8-4df6-8c2e-89a0cb9ca019', 'az', 'explanation', 13, 'Sətir-sətir izah və İcra addımları', '{"text":"Şərtlər ən yüksək pillədən başlayır; `85` üçün hansı blok işləyir?","steps":[{"line":2,"note":"`85 >= 90` yalandır, keçirik."},{"line":4,"note":"`85 >= 80` doğrudur: `qiymet = \"B\"` yazılır. Zəncirin qalanı (70, 50, else) yoxlanmır."},{"line":12,"note":"f-string `bal` və `qiymet` dəyərlərini mətnə yazır."}]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('de7b8c5e-4f5b-46ac-826b-9ef379132427', 'f0deb767-b5f8-4df6-8c2e-89a0cb9ca019', 'az', 'code', 14, 'Nümunə 4: bankomat — pilləli yoxlama', '{"language":"python","filename":"bankomat.py","code":"duzgun_pin = \"1234\"\ndaxil_edilen = \"1234\"\nbalans = 100\nmebleg = 150\nif daxil_edilen == duzgun_pin:\n    if mebleg <= balans:\n        balans = balans - mebleg\n        print(\"Pul verildi. Qalıq:\", balans)\n    else:\n        print(\"Balans kifayət etmir\")\nelse:\n    print(\"PIN səhvdir\")","expected_output":"Balans kifayət etmir"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('0f82eb5a-043d-41e8-841c-aa7999378987', 'f0deb767-b5f8-4df6-8c2e-89a0cb9ca019', 'az', 'explanation', 15, 'Sətir-sətir izah və İcra addımları', '{"text":"PIN düzgündür, amma məbləğ balansdan çoxdur.","steps":[{"line":5,"note":"PIN-lər bərabərdir (`\"1234\" == \"1234\"`) → `True`, xarici blok işləyir."},{"line":6,"note":"`150 <= 100` yalandır, daxili `if` bloku (7–8-ci sətir) atlanır."},{"line":10,"note":"Daxili `else` işləyir: `Balans kifayət etmir`."},{"line":12,"note":"Xarici `else` (PIN səhvdir) işləmir, çünki PIN düzgün idi."}]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('e9e1a3ba-b167-461a-87ae-e3c4adbccd46', 'f0deb767-b5f8-4df6-8c2e-89a0cb9ca019', 'az', 'note', 16, 'Şərt cədvəli ilə planlaşdırın', '{"text":"Kod yazmazdan əvvəl kağıza yazın: hansı hallar var və hər birində nə çap olunmalıdır? Bankomat üçün: PIN səhv → \"PIN səhvdir\"; PIN düzgün və məbləğ ≤ balans → \"Pul verildi\"; PIN düzgün və məbləğ > balans → \"Balans kifayət etmir\". Hər hal üçün bir test seçin və kodu onlarla yoxlayın."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('258a8835-d9ec-452f-883b-2c96d73fcd40', 'f0deb767-b5f8-4df6-8c2e-89a0cb9ca019', 'az', 'warning', 17, 'Xəta 1: else-in yanlış səviyyədə yazılması', '{"text":"Xəta mesajı çıxmır, amma 15 yaşlı istifadəçiyə \"Bilet alın\" yazılır, halbuki o ümumiyyətlə daxil ola bilməz.","common_mistake":"yas = 15\nbilet_var = True\nif yas >= 18:\n    if bilet_var:\n        print(\"Daxil ola bilərsiniz\")\nelse:\n    print(\"Bilet alın\")","why_it_happens":"Bu `else` heç boşluqsuz yazılıb, yəni xarici `if yas >= 18:`-ə aiddir, daxili `if bilet_var:`-a yox. Yaş 15 olduğu üçün xarici şərt yalandır və `else` işləyir. Niyyət isə `else`-in daxili `if`-ə aid olması idi.","corrected_code":"yas = 15\nbilet_var = True\nif yas >= 18:\n    if bilet_var:\n        print(\"Daxil ola bilərsiniz\")\n    else:\n        print(\"Bilet alın\")\nelse:\n    print(\"18 yaşdan kiçiklər daxil ola bilməz\")"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('b1a4938e-d992-4cb0-8d42-84458402ac19', 'f0deb767-b5f8-4df6-8c2e-89a0cb9ca019', 'az', 'warning', 18, 'Xəta 2: blokun içində uyğunsuz boşluq (IndentationError)', '{"text":"Eyni blokun sətirləri müxtəlif sayda boşluqla yazılıb.","common_mistake":"x = 5\nif x > 3:\n    print(\"a\")\n  print(\"b\")","why_it_happens":"Python blokun sətirlərinin eyni səviyyədə olmasını tələb edir. 4 boşluqdan sonra 2 boşluqla yazılan sətir heç bir əvvəlki səviyyəyə uyğun gəlmir.","corrected_code":"x = 5\nif x > 3:\n    print(\"a\")\n    print(\"b\")","expected_error":"IndentationError"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('6e744ee4-6f12-47a2-8ec2-56583ef648dc', 'f0deb767-b5f8-4df6-8c2e-89a0cb9ca019', 'az', 'warning', 19, 'Xəta 3: elif əvəzinə ayrı if yazmaq', '{"text":"95 bal üçün həm A, həm B çıxır — xəta mesajı yoxdur, amma nəticə yanlışdır.","common_mistake":"bal = 95\nif bal >= 90:\n    print(\"A\")\nif bal >= 80:\n    print(\"B\")","why_it_happens":"Ayrı yazılmış `if`-lər bir-birindən asılı deyil, hər biri yoxlanır. `95 >= 90` də, `95 >= 80` də doğrudur. Yalnız bir cavab lazım olanda `elif` istifadə edin.","corrected_code":"bal = 95\nif bal >= 90:\n    print(\"A\")\nelif bal >= 80:\n    print(\"B\")"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('39750147-565e-4c51-88c9-b846b90411c6', 'f0deb767-b5f8-4df6-8c2e-89a0cb9ca019', 'az', 'exercise', 20, 'Praktik Tapşırıq: Müsbət, mənfi, yoxsa sıfır?', '{"display_mode":"inline"}'::jsonb, '7cb36652-7aae-40f0-81c1-dfd8394c2004', NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('44b09849-c6c9-45f1-8c05-f4edb255e49d', 'f0deb767-b5f8-4df6-8c2e-89a0cb9ca019', 'az', 'explanation', 21, 'Həll və izah: Müsbət, mənfi, yoxsa sıfır?', '{"text":"Əvvəlcə tapşırığı özün həll etməyə çalış. Ancaq ilişəndə və ya yoxlamaq istəyəndə aşağıdakı həllə bax.","language":"python","reveal_title":"Həlli və izahı göstər","reveal_code":"n = int(input())\nif n > 0:\n    print(\"Müsbət\")\nelif n < 0:\n    print(\"Mənfi\")\nelse:\n    print(\"Sıfır\")","reveal_explanation":"Üç hal var və biri-birini istisna edir, ona görə `if/elif/else` uyğundur. Sonuncu hal üçün şərt yazmaq lazım deyil: ədəd nə müsbət, nə mənfi deyilsə, deməli sıfırdır — `else` bunu tutur.","verify_stdin":"5"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('03abcd01-91e0-4bc4-8cc3-58cea8e6a09d', 'f0deb767-b5f8-4df6-8c2e-89a0cb9ca019', 'az', 'exercise', 22, 'Praktik Tapşırıq: Kino bileti: yaş və tələbə kartı', '{"display_mode":"inline"}'::jsonb, '0a4254ba-6cf7-4180-812f-4b2e5fb8a9cf', NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('6d8922b9-a341-4ab4-888b-6a1297affd58', 'f0deb767-b5f8-4df6-8c2e-89a0cb9ca019', 'az', 'explanation', 23, 'Həll və izah: Kino bileti: yaş və tələbə kartı', '{"text":"Əvvəlcə tapşırığı özün həll etməyə çalış. Ancaq ilişəndə və ya yoxlamaq istəyəndə aşağıdakı həllə bax.","language":"python","reveal_title":"Həlli və izahı göstər","reveal_code":"yas = int(input())\nkart = input()\nif yas < 12:\n    qiymet = 5\nelse:\n    if kart == \"beli\":\n        qiymet = 7\n    else:\n        qiymet = 10\nprint(\"Qiymət:\", qiymet, \"AZN\")","reveal_explanation":"Əvvəl yaşa baxırıq: uşaq üçün kart sualı əhəmiyyətsizdir, ona görə kart yalnız `else` bloku daxilində yoxlanır — bu daxili şərtdir. `qiymet` dəyişəni hər halda dəyər alır və sonda bir yerdə çap olunur; belə yazmaq `print`-i təkrarlamaqdan yaxşıdır.","verify_stdin":"8\nxeyr"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('c070f27a-752b-4c0a-8026-6bd0fabec492', 'f0deb767-b5f8-4df6-8c2e-89a0cb9ca019', 'az', 'exercise', 24, 'Praktik Tapşırıq: Bankomat', '{"display_mode":"inline"}'::jsonb, '7120d77a-f47e-4ebc-8537-93ad2e3d8c10', NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('e4e66f03-653c-474b-8b44-8437b2546cd4', 'f0deb767-b5f8-4df6-8c2e-89a0cb9ca019', 'az', 'explanation', 25, 'Həll və izah: Bankomat', '{"text":"Əvvəlcə tapşırığı özün həll etməyə çalış. Ancaq ilişəndə və ya yoxlamaq istəyəndə aşağıdakı həllə bax.","language":"python","reveal_title":"Həlli və izahı göstər","reveal_code":"pin = input()\nbalans = int(input())\nmebleg = int(input())\nif pin != \"1234\":\n    print(\"PIN səhvdir\")\nelif mebleg <= 0:\n    print(\"Məbləğ düzgün deyil\")\nelif mebleg > balans:\n    print(\"Balans kifayət etmir\")\nelse:\n    print(\"Pul verildi. Qalıq:\", balans - mebleg)","reveal_explanation":"Şərtlər sıra ilə yoxlanır: əvvəl PIN, sonra məbləğin özü düzgündürmü (mənfi məbləğ mənasızdır), sonra balans. Sıra əhəmiyyətlidir: məbləğ mənfi olduqda `mebleg > balans` doğru olmazdı və səhv şəkildə pul verilə bilərdi. Burada daxili şərt əvəzinə düz `elif` zənciri istifadə etdik — hər halın şərti əvvəlkilərin yalan olduğunu artıq bildiyi üçün bu qısa və oxunaqlıdır. Dərsdəki daxili şərt versiyası da düzgün olardı; seçim oxunaqlılıqdan asılıdır.","verify_stdin":"1234\n100\n40"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('d937ab78-5d4a-44be-81a7-935b202bb4ac', 'f0deb767-b5f8-4df6-8c2e-89a0cb9ca019', 'az', 'explanation', 26, 'Çətinlik: Üçbucağın növü', '{"text":"Üç tərəf oxuyun (tam ədədlər). Əvvəl üçbucağın mümkün olub-olmadığını yoxlayın (3.2-dəki qayda): mümkün deyilsə `Mümkün deyil` çap edin. Mümkündürsə növünü müəyyən edin: üç tərəf bərabərdirsə `Bərabərtərəfli`, iki tərəf bərabərdirsə `Bərabəryanlı`, heç biri bərabər deyilsə `Müxtəlifyanlı`. Düşünün: hansı yoxlamanı əvvəl etmək lazımdır və niyə? Daxili şərt, yoxsa `elif` zənciri?","language":"python","reveal_title":"Əvvəlcə özün cəhd et — Nümunə həlli və izahı göstər","reveal_code":"a = int(input())\nb = int(input())\nc = int(input())\nif a + b > c and a + c > b and b + c > a:\n    if a == b and b == c:\n        print(\"Bərabərtərəfli\")\n    elif a == b or b == c or a == c:\n        print(\"Bərabəryanlı\")\n    else:\n        print(\"Müxtəlifyanlı\")\nelse:\n    print(\"Mümkün deyil\")","verify_stdin":"3\n4\n5","reveal_explanation":"Mümkünlük yoxlaması xaricdə olmalıdır, çünki mümkün olmayan üçbucağın növü barədə danışmaq mənasızdır — bu daxili şərt üçün klassik səbəbdir. Daxili hissədə `elif` zənciri sıraya görə işləyir: əvvəl ən dar hal (üç bərabər), sonra daha geniş hal (hər hansı iki bərabər). Sıranı dəyişsək, `5, 5, 5` bərabəryanlı kimi çıxardı, çünki iki tərəfin bərabərliyi şərti də doğrudur. Testlər: `3,4,5` → Müxtəlifyanlı; `5,5,5` → Bərabərtərəfli; `5,5,8` → Bərabəryanlı; `1,2,3` → Mümkün deyil."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('411a9ac1-d9da-492c-8139-d5670b381260', 'f0deb767-b5f8-4df6-8c2e-89a0cb9ca019', 'az', 'quiz', 27, '3.3 Bilik yoxlaması: daxili şərtlər', '{"display_mode":"inline"}'::jsonb, NULL, 'd0a8d077-89a2-44c5-89af-8e9c66540e0c', true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('d2f21ddb-bc97-453c-8a4a-aa430465f7ad', 'f0deb767-b5f8-4df6-8c2e-89a0cb9ca019', 'az', 'summary', 28, 'Dərsin Xülasəsi', '{"key_takeaways":["Daxili `if` yalnız xarici şərt doğru olduqda yoxlanılır.","`else` özündən əvvəl eyni səviyyədə olan `if`-ə aiddir: boşluq sayı mənanı dəyişir.","Yalnız bir cavab lazımdırsa `if/elif/else`, bir neçə müstəqil yoxlama lazımdırsa ayrı `if`-lər yazın.","Şərtləri dardan genişə doğru düzün və kağız üzərində şərt cədvəli çəkin."],"completion_criteria":["Hər `else`-in hansı `if`-ə aid olduğunu göstərə bilirəm","Ayrı `if` ilə `elif` fərqini nümunə ilə izah edə bilirəm","Pilləli yoxlamanı (PIN → balans) özüm yaza bilirəm"],"next_step_hint":"Növbəti dərs bu modulun layihəsidir: mətn metodları, `len()`, `and/or`, `in` və `elif` zəncirini bir yerə yığıb qeydiyyat formasının parol yoxlayıcısını yazacaqsınız."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('b501006f-9a1b-4dbc-89b4-088ffadb64bb', '56b32236-f321-4088-863f-6a741e0ef6e9', 'az', 'paragraph', 1, 'Niyə bu mövzunu öyrənirik?', '{"text":"Hər sayt qeydiyyatda istifadəçi adı və parolu yoxlayır. Bu layihədə indiyə qədər öyrəndiyiniz mətn metodlarını və şərtləri real bir məsələdə birləşdirirsiniz. Daha vacibi: məsələni özünüz kiçik addımlara bölməyi və planlamağı məşq edirsiniz.","objectives":["Uzun məsələni sıralı qaydalara bölmək","`strip()`, `lower()`, `len()`, `in`, `!=` və `elif` zəncirini birlikdə istifadə etmək","Qaydaların sırasının nəticəyə təsirini izah etmək","Sərhəd hallarını (tam 8 simvol, boş ad) test etmək"],"prerequisites":["Dərs 3.1: mətn metodları, `len()`, `in`","Dərs 3.2: `and`, `or`, `not`","Dərs 3.3: `elif` zənciri"]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('11c27542-5f79-462b-83a4-de3781e8a052', '56b32236-f321-4088-863f-6a741e0ef6e9', 'az', 'heading', 2, NULL, '{"level":2,"text":"Layihənin məsələsi"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('df8fe6b1-7041-4371-8cfa-05b1a8030b8f', '56b32236-f321-4088-863f-6a741e0ef6e9', 'az', 'paragraph', 3, NULL, '{"text":"Qeydiyyat formasına üç məlumat daxil edilir: istifadəçi adı, parol və parolun təkrarı. Proqram bu məlumatları qaydalar üzrə yoxlayır və ilk pozulan qaydanı bildirir. Hamısı düzgündürsə qeydiyyat uğurlu olur. Bu mürəkkəb görünə bilər, amma əslində beş sadə qaydadır — hər birini ayrıca həll edib birləşdirəcəyik."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('d4be1493-a612-4e6b-88ec-253eea65547b', '56b32236-f321-4088-863f-6a741e0ef6e9', 'az', 'example', 4, 'Analogiya: təhlükəsizlik yoxlama xətti', '{"scenario":"Hava limanında yoxlama məntəqələri ardıcıl düzülüb. Birinci məntəqədə problem tapılsa, sizi dərhal saxlayırlar, qalan məntəqələrə keçməzsiniz. Bizim proqramda da qaydalar ardıcıl yoxlanır və ilk pozulan qayda barədə mesaj verilir.","language":"python","walkthrough":"Bu `if/elif/else` zənciri ilə tam üst-üstə düşür: Python ilk doğru şərtdə dayanır. Fərq: analogiyada məntəqələr \"keçir\", bizdə isə şərt \"pozuntu varmı?\" sualına cavab verir."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('20b65e3a-576f-4eed-8b69-3698eafcb79e', '56b32236-f321-4088-863f-6a741e0ef6e9', 'az', 'heading', 5, NULL, '{"level":2,"text":"Layihənin tələbləri və yanaşma"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('52870cdc-2038-4336-8289-49bede78ee1a', '56b32236-f321-4088-863f-6a741e0ef6e9', 'az', 'paragraph', 6, NULL, '{"text":"**Tələblər.** Üç sətir oxunur: `ad`, `parol`, `tekrar`. İstifadəçi adı əvvəl `strip()` ilə təmizlənir. Qaydalar bu sırayla yoxlanır, ilk pozulan qayda üçün mesaj çap olunur: (1) ad boşdursa `Xəta: ad boş ola bilməz`; (2) parol 8 simvoldan qısadırsa `Xəta: parol ən azı 8 simvol olmalıdır`; (3) parolun içində istifadəçi adı (böyük/kiçik hərfə baxmadan) varsa `Xəta: parol istifadəçi adını ehtiva etməməlidir`; (4) parol ilə təkrar eyni deyilsə `Xəta: parollar uyğun gəlmir`; (5) hamısı düzgündürsə `Qeydiyyat uğurludur: <ad>`. **Yanaşma.** Hər qaydanı bir şərt kimi yazın: (1) `len(ad) == 0`; (2) `len(parol) < 8`; (3) `ad.lower() in parol.lower()`; (4) `parol != tekrar`. Sonra bunları `elif` zənciri ilə birləşdirin. **Niyə bu sıra?** Boş ad yoxlaması 3-cü qaydadan əvvəl olmalıdır: boş mətn `\"\"` istənilən mətnin içində var sayılır (`\"\" in \"abc\"` `True`-dur), ona görə sıranı dəyişsək boş ad səhv mesajla nəticələnərdi."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('b99eadfa-5f3b-4805-8fad-fc9bbf61dbee', '56b32236-f321-4088-863f-6a741e0ef6e9', 'az', 'code', 7, 'İpucu: qaydaların ayrı-ayrı yoxlanması', '{"language":"python","filename":"ayri_qaydalar.py","code":"ad = \"Aysel\"\nparol = \"MyAyselPass1\"\nprint(len(ad) == 0)\nprint(len(parol) < 8)\nprint(ad.lower() in parol.lower())\nprint(\"\" in \"abc\")","expected_output":"False\nFalse\nTrue\nTrue"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('bdee23fd-25ef-49c4-80a5-1ec6df44f05e', '56b32236-f321-4088-863f-6a741e0ef6e9', 'az', 'code', 8, 'Nümunə: tək qayda — parolun uzunluğu', '{"language":"python","filename":"uzunluq_qaydasi.py","code":"parol = \"abc123\"\nif len(parol) < 8:\n    print(\"Xəta: parol ən azı 8 simvol olmalıdır\")\nelse:\n    print(\"Uzunluq qaydası keçdi\")","expected_output":"Xəta: parol ən azı 8 simvol olmalıdır"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('c87b046f-8d0a-4be1-8eb9-0f4ad3c17538', '56b32236-f321-4088-863f-6a741e0ef6e9', 'az', 'explanation', 9, 'Sətir-sətir izah və İcra addımları', '{"text":"Layihəni bir qaydadan başlayaraq böyüdürük.","steps":[{"line":1,"note":"`\"abc123\"` mətnində 6 simvol var."},{"line":2,"note":"`len(parol) < 8` → `6 < 8` → `True`. Birinci blok işləyir."},{"line":3,"note":"Xəta mesajı çap olunur."}]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('931b19c3-ac62-4022-8c86-e116d858e39b', '56b32236-f321-4088-863f-6a741e0ef6e9', 'az', 'code', 10, 'Nümunə: iki qaydanı elif ilə birləşdirmək', '{"language":"python","filename":"iki_qayda.py","code":"ad = \"Ali\"\nparol = \"12345678\"\nif len(ad) == 0:\n    print(\"Xəta: ad boş ola bilməz\")\nelif len(parol) < 8:\n    print(\"Xəta: parol ən azı 8 simvol olmalıdır\")\nelse:\n    print(\"Hələlik düzgün\")","expected_output":"Hələlik düzgün"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('6eb73722-3ae8-413c-8ba3-c7702c2ce3be', '56b32236-f321-4088-863f-6a741e0ef6e9', 'az', 'explanation', 11, 'Sətir-sətir izah və İcra addımları', '{"text":"`12345678` tam 8 simvoldur — sərhəd halı.","steps":[{"line":3,"note":"`len(\"Ali\") == 0` → `3 == 0` → `False`."},{"line":5,"note":"`len(parol) < 8` → `8 < 8` → `False`. Tam 8 simvol qəbul olunur, çünki qayda \"8-dən az\" deyil, \"ən azı 8\" idi."},{"line":7,"note":"Heç bir xəta yoxdur, `else` işləyir."}]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('d8986882-dd37-4f94-8796-ad66d7439ed5', '56b32236-f321-4088-863f-6a741e0ef6e9', 'az', 'warning', 12, 'Xəta 1: qaydaların sırası', '{"text":"Boş ad yoxlamasını sona qoymaq.","common_mistake":"ad = \"\"\nparol = \"abcdefgh\"\nif ad.lower() in parol.lower():\n    print(\"Xəta: parol istifadəçi adını ehtiva etməməlidir\")\nelif len(ad) == 0:\n    print(\"Xəta: ad boş ola bilməz\")","why_it_happens":"Boş mətn `\"\"` istənilən mətnin içində var sayılır, ona görə `\"\" in \"abcdefgh\"` `True`-dur. Boş ad səhv mesajla (\"parol adı ehtiva edir\") nəticələnir. Daha spesifik və əsas qaydanı əvvəl yoxlamaq lazımdır.","corrected_code":"ad = \"\"\nparol = \"abcdefgh\"\nif len(ad) == 0:\n    print(\"Xəta: ad boş ola bilməz\")\nelif ad.lower() in parol.lower():\n    print(\"Xəta: parol istifadəçi adını ehtiva etməməlidir\")"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('bae656b5-2e89-407a-8acc-2981abd6a313', '56b32236-f321-4088-863f-6a741e0ef6e9', 'az', 'warning', 13, 'Xəta 2: adı təmizləməmək', '{"text":"İstifadəçi adın sonuna təsadüfən boşluq qoyur.","common_mistake":"ad = \"Aysel \"\nparol = \"MyAyselPass1\"\nprint(ad.lower() in parol.lower())","why_it_happens":"`\"aysel \"` (sonunda boşluq) parolda tapılmır, çünki parolda həmin boşluq yoxdur. Nəticə `False` çıxır və pozuntu aşkarlanmır. Ad əvvəl `strip()` ilə təmizlənməlidir.","corrected_code":"ad = \"Aysel \"\nad = ad.strip()\nparol = \"MyAyselPass1\"\nprint(ad.lower() in parol.lower())"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('8380cc9f-1b7b-42ba-8f73-7bfb79a7e712', '56b32236-f321-4088-863f-6a741e0ef6e9', 'az', 'exercise', 14, 'Praktik Tapşırıq: Layihə: Qeydiyyat yoxlayıcısı', '{"display_mode":"inline"}'::jsonb, 'e213c3b1-9d10-4b35-8d82-62246619f091', NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('acdc6bc1-ef78-4b24-8c53-5db347de9ec6', '56b32236-f321-4088-863f-6a741e0ef6e9', 'az', 'explanation', 15, 'Həll və izah: Layihə: Qeydiyyat yoxlayıcısı', '{"text":"Əvvəlcə tapşırığı özün həll etməyə çalış. Ancaq ilişəndə və ya yoxlamaq istəyəndə aşağıdakı həllə bax.","language":"python","reveal_title":"Həlli və izahı göstər","reveal_code":"ad = input().strip()\nparol = input()\ntekrar = input()\nif len(ad) == 0:\n    print(\"Xəta: ad boş ola bilməz\")\nelif len(parol) < 8:\n    print(\"Xəta: parol ən azı 8 simvol olmalıdır\")\nelif ad.lower() in parol.lower():\n    print(\"Xəta: parol istifadəçi adını ehtiva etməməlidir\")\nelif parol != tekrar:\n    print(\"Xəta: parollar uyğun gəlmir\")\nelse:\n    print(\"Qeydiyyat uğurludur:\", ad)","reveal_explanation":"Plan: dörd pozuntu şərti və bir uğur halı → `elif` zənciri. `input().strip()` birinci sətri oxuyub dərhal təmizləyir (metod zənciri). (1) `len(ad) == 0` ən əvvəldə olmalıdır, çünki boş mətn hər mətnin içində var sayılır. (2) `len(parol) < 8` — tam 8 simvol keçir (sərhəd). (3) `ad.lower() in parol.lower()` böyük/kiçik hərfi nəzərə almır. (4) `parol != tekrar` — parollar məhz eyni olmalıdır, burada hərf həssaslığı qalır. `else` yalnız bütün qaydalar keçəndə işləyir. Ən çox yanılan yer: sərhəd (8 simvol) və sıra.","verify_stdin":"\nabcdefgh\nabcdefgh"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('8188dec7-dc5b-45f3-83da-aa411527c380', '56b32236-f321-4088-863f-6a741e0ef6e9', 'az', 'explanation', 16, 'Əlavə çətinlik: parolun gücü', '{"text":"Layihəni genişləndirin: bütün qaydalar keçdikdən sonra parolun gücünü də bildirin. Parol 12 və ya daha çox simvoldursa `Güclü parol`, 10–11 simvoldursa `Orta parol`, əks halda (8–9) `Zəif parol` yazın. Bu mesaj `Qeydiyyat uğurludur: <ad>` sətrindən sonra ayrıca sətirdə çıxsın. Düşünün: bu yeni yoxlama hansı şərtin içində olmalıdır — `else` blokunun içində, yoxsa ondan sonra? Niyə?","language":"python","reveal_title":"Əvvəlcə özün cəhd et — Nümunə həlli və izahı göstər","reveal_code":"ad = input().strip()\nparol = input()\ntekrar = input()\nif len(ad) == 0:\n    print(\"Xəta: ad boş ola bilməz\")\nelif len(parol) < 8:\n    print(\"Xəta: parol ən azı 8 simvol olmalıdır\")\nelif ad.lower() in parol.lower():\n    print(\"Xəta: parol istifadəçi adını ehtiva etməməlidir\")\nelif parol != tekrar:\n    print(\"Xəta: parollar uyğun gəlmir\")\nelse:\n    print(\"Qeydiyyat uğurludur:\", ad)\n    if len(parol) >= 12:\n        print(\"Güclü parol\")\n    elif len(parol) >= 10:\n        print(\"Orta parol\")\n    else:\n        print(\"Zəif parol\")","verify_stdin":"Aysel\nGizli2026XYZ\nGizli2026XYZ","reveal_explanation":"Güc yoxlaması yalnız qeydiyyat UĞURLU olduqda mənalıdır, ona görə `else` blokunun daxilində (daxili şərt kimi) yazılır. Xəta halında parolun gücündən danışmağa ehtiyac yoxdur. Daxili hissədə yenə `elif` zənciri istifadə olunur və şərtlər ən genişdən dara doğru yazılıb: `>= 12`, sonra `>= 10`, qalan hamısı zəif. Yoxlama: 12 simvol → Güclü, 10 → Orta, 9 → Zəif."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('8b77bc6a-ed2c-478b-8bd6-890790364a77', '56b32236-f321-4088-863f-6a741e0ef6e9', 'az', 'quiz', 17, '3.4 Layihə yoxlaması', '{"display_mode":"inline"}'::jsonb, NULL, '2cca610e-18cb-4707-8455-735daca70b49', true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('ff1ebb25-423c-4326-839a-664afc910ed4', '56b32236-f321-4088-863f-6a741e0ef6e9', 'az', 'summary', 18, 'Dərsin Xülasəsi', '{"key_takeaways":["Böyük məsələni sıralı kiçik qaydalara bölün, hər birini ayrıca yoxlayın.","Qaydaların sırası nəticəni dəyişə bilər: spesifik və əsas yoxlamalar əvvəl gəlir.","Sərhəd hallarını (8 simvol, boş mətn) həmişə test edin.","İstifadəçi girişini yoxlamazdan əvvəl `strip()` ilə təmizləyin."],"completion_criteria":["Layihəni kömək olmadan sıfırdan yaza bilirəm","Qaydaların sırasının niyə vacib olduğunu izah edə bilirəm","Sərhəd hallarını özüm seçib test edə bilirəm"],"next_step_hint":"Növbəti modulda proqramlarınız təkrarlama qabiliyyəti qazanacaq: `for` və `while` dövrləri ilə eyni işi yüzlərlə dəfə sətir-sətir yazmadan icra edəcəksiniz. Məsələn, parol səhv olduqda istifadəçidən təkrar-təkrar soruşa biləcəksiniz."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('a9bf6aa0-5a5e-4a16-8bb0-b69cd945663a', '30000000-0000-4000-8000-000000000009', 'az', 'paragraph', 1, 'Niyə bu mövzunu öyrənirik?', '{"text":"Təsəvvür et ki, ekrana 100 dəfə \"Salam\" yazdırmaq lazımdır. print(\"Salam\") sətrini 100 dəfə əllə yazmaq həm yorucudur, həm də səhv etmək asandır. Kompüterlər məhz təkrarlanan işləri sürətlə və yorulmadan görmək üçün yaradılıb. Dövr (loop) eyni kodu bir dəfə yazıb istədiyimiz qədər təkrar işlətməyə imkan verir. Bu dərsdə for dövrünü öyrənirik.","objectives":["Dövrün nə olduğunu və nə üçün lazım olduğunu öz sözlərinlə izah etmək","for dövrünü range(stop), range(start, stop) və range(start, stop, step) ilə yazmaq","range()-də son ədədin daxil olmadığını (stop xaric olunur) bilmək","Dövr dəyişəninin hər təkrarda necə dəyişdiyini addım-addım izləmək","Mətnin hərflərini for harf in metn ilə gəzmək","Cəm yığmaq üçün cem = cem + i şablonundan istifadə etmək","Dövrün bədənini düzgün girinti (indentation) ilə yazmaq"],"prerequisites":["Dəyişənlər və print()","int(), input() və riyazi əməllər","if / else və müqayisə operatorları","f-string və mətnin hərfləri (indeks) haqqında ilkin bilik"]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('0dc30a79-8a10-4a81-80bb-abec5de32aef', '30000000-0000-4000-8000-000000000009', 'az', 'heading', 2, NULL, '{"level":2,"text":"for dövrü nədir? Çox sadə izah"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('f74afc7c-36f2-4375-8e57-bf09a90ef861', '30000000-0000-4000-8000-000000000009', 'az', 'paragraph', 3, NULL, '{"text":"**Dövr (loop)** — eyni kod hissəsinin dəfələrlə təkrar işləməsidir. Hər təkrara **iterasiya** deyilir (iterasiya sadəcə \"bir dövrə\" deməkdir).\n\n**for dövrü** təkrarların sayı əvvəlcədən məlum olanda işlədilir. Məsələn: \"5 dəfə təkrarla\" və ya \"1-dən 10-a qədər hər ədəd üçün bunu et\".\n\nSay aralığı yaratmaq üçün **range()** işlədirik. **range(5)** \"0, 1, 2, 3, 4\" ədədlərini verir — yəni 0-dan başlayır, 5-ə çatmır. Bu, təəccüblü görünə bilər, amma qayda sadədir: **son ədəd (stop) daxil olmur**.\n\n**Dövr dəyişəni** — hər təkrarda yeni dəyər alan dəyişəndir. `for i in range(3):` yazanda `i` əvvəlcə 0, sonra 1, sonra 2 olur.\n\n**Bədən (body)** — dövrün içində təkrarlanan sətirlərdir. Python bədəni **girinti** (sətrin əvvəlində 4 boşluq) ilə tanıyır. Girinti olmasa, sətir dövrə aid sayılmır.\n\n**Akkumulyator (yığıcı)** — nəticəni yığmaq üçün dövrdən əvvəl yaradılan dəyişəndir. Məsələn `cem = 0` yazıb hər təkrarda ona ədəd əlavə edirik."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('9428a5df-3eaa-4568-8e59-c98a54b33934', '30000000-0000-4000-8000-000000000009', 'az', 'example', 4, 'Real həyat bənzətməsi: boşqabları yumaq', '{"scenario":"Evdə 5 boşqab var və hamısını yumaq lazımdır. Sən \"boşqabı götür, sabunla, yu, qurula\" işini hər boşqab üçün təkrar edirsən. Hər boşqab üçün təlimatı yenidən oxumursan — eyni təlimatı 5 dəfə icra edirsən. Dövr də belədir: bir dəfə yazılmış təlimat bir neçə dəfə icra olunur. \"Hazırkı boşqab\" isə dövr dəyişəni kimidir: hər dəfə başqa boşqab olur.","language":"python","walkthrough":"Bu, yalnız bənzətmədir. Python-da \"boşqab\" yoxdur: dövr dəyişəni sadəcə dəyər saxlayan dəyişəndir (məsələn 0, 1, 2...). Real fərq: Python hər təkrardan əvvəl dövr dəyişəninə növbəti dəyəri avtomatik mənimsədir, sən bunu əllə etmirsən. Dövr bitəndən sonra dəyişən sonuncu dəyərini saxlayır."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('36d878d4-3c37-4040-8719-2b370c8cf9d0', '30000000-0000-4000-8000-000000000009', 'az', 'heading', 5, NULL, '{"level":2,"text":"Texniki izah: for, range() və girinti"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('f5f62a89-c82e-40c2-8a28-e644ae96c3c4', '30000000-0000-4000-8000-000000000009', 'az', 'paragraph', 6, NULL, '{"text":"**Sintaksis:** `for dəyişən in ardıcıllıq:` sətri iki nöqtə ilə bitməlidir. Ondan sonrakı bədən sətirləri eyni miqdarda (adətən 4 boşluq) içəridən yazılır.\n\n**range() üç şəkildə yazılır:**\n- `range(stop)` — 0-dan başlayır, 1-1 artır, `stop`-a çatmadan dayanır. `range(4)` → 0, 1, 2, 3.\n- `range(start, stop)` — `start`-dan başlayır, `stop`-a çatmadan dayanır. `range(2, 6)` → 2, 3, 4, 5.\n- `range(start, stop, step)` — `step` qədər addımlayır. `range(0, 10, 3)` → 0, 3, 6, 9. Addım **mənfi** ola bilər: `range(5, 0, -1)` → 5, 4, 3, 2, 1 (geriyə sayım). Mənfi addımda start stop-dan böyük olmalıdır, yoxsa heç bir təkrar olmur.\n\nHər üç halda **stop heç vaxt daxil olmur**. Düz 1-dən 5-ə qədər saymaq üçün `range(1, 6)` yazılır.\n\nRange-in içindəki ədədlər tam ədəd olmalıdır. `input()` mətn qaytardığı üçün onu `int()` ilə ədədə çevirmək lazımdır.\n\n**Mətn üzərində dövr:** `for harf in metn:` yazanda mətnin hər simvolu soldan sağa bir-bir `harf` dəyişəninə düşür.\n\n**Cəm şablonu:** `cem = 0` (dövrdən əvvəl), sonra dövrün içində `cem = cem + i`. Bu sətir \"cem-in köhnə dəyərinə i-ni əlavə et və nəticəni yenə cem-ə yaz\" deməkdir."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('d022b93d-49ea-4621-8b4b-c3c5daa675da', '30000000-0000-4000-8000-000000000009', 'az', 'code', 7, 'for dövrünün ümumi forması', '{"language":"python","filename":"for_sintaksis.py","code":"for i in range(3):\n    print(i)","expected_output":"0\n1\n2"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('9cfaa1dd-b369-4c53-822a-f3beadbfa5b7', '30000000-0000-4000-8000-000000000009', 'az', 'code', 8, 'Nümunə 1: range(5) ilə ən sadə dövr', '{"language":"python","filename":"range_bir_arqument.py","code":"for i in range(5):\n    print(i)\nprint(\"Dövr bitdi\")","expected_output":"0\n1\n2\n3\n4\nDövr bitdi"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('e93ba0cc-01a3-4779-830d-89e5d8f40015', '30000000-0000-4000-8000-000000000009', 'az', 'explanation', 9, 'Sətir-sətir izah və İcra addımları', '{"text":"Bu, ən sadə for dövrüdür. Əvvəlcə sətirlərin nə etdiyinə, sonra isə i dəyişəninin hər təkrarda necə dəyişdiyinə baxaq.","steps":[{"line":1,"note":"Sətir 1: range(5) 0, 1, 2, 3, 4 ədədlərini hazırlayır. Dövr hər ədədi növbə ilə i dəyişəninə verir. Sətir iki nöqtə ilə bitir."},{"line":2,"note":"Sətir 2: girintili olduğu üçün dövrün bədənidir. i hansı dəyər alıbsa onu çap edir."},{"line":3,"note":"Sətir 3: girintisizdir, deməli dövrə aid deyil. Dövr tam bitəndən sonra yalnız bir dəfə işləyir."},{"line":1,"note":"İcra izi: 1-ci təkrar i = 0 → print 0. 2-ci təkrar i = 1 → print 1. 3-cü təkrar i = 2 → print 2. 4-cü təkrar i = 3 → print 3. 5-ci təkrar i = 4 → print 4. Ədəd qalmadı, dövr bitir. Cəmi 5 təkrar oldu, amma 5 çap olunmadı."}]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('1f26495a-cac8-4501-82d2-7c5d8e364b68', '30000000-0000-4000-8000-000000000009', 'az', 'code', 10, 'Nümunə 2: range(start, stop) ilə 1-dən 5-ə qədər', '{"language":"python","filename":"range_start_stop.py","code":"for i in range(1, 6):\n    print(f\"{i} x 2 = {i * 2}\")","expected_output":"1 x 2 = 2\n2 x 2 = 4\n3 x 2 = 6\n4 x 2 = 8\n5 x 2 = 10"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('a9244ad8-c1af-4768-819d-db0f1458ecb1', '30000000-0000-4000-8000-000000000009', 'az', 'explanation', 11, 'Sətir-sətir izah və İcra addımları', '{"text":"Burada 1-dən 5-ə qədər ədədlərin 2-yə vurulmasını çap edirik. 5 daxil olsun deyə stop kimi 6 yazırıq.","steps":[{"line":1,"note":"Sətir 1: range(1, 6) 1, 2, 3, 4, 5 verir. 6 daxil olmur."},{"line":2,"note":"Sətir 2: f-string içində {i} dövr dəyişəninin hazırkı dəyərini, {i * 2} isə onun iki mislini göstərir."},{"line":1,"note":"İcra izi: i = 1 → \"1 x 2 = 2\". i = 2 → \"2 x 2 = 4\". i = 3 → \"3 x 2 = 6\". i = 4 → \"4 x 2 = 8\". i = 5 → \"5 x 2 = 10\". Sonra dövr bitir."}]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('ca6edc9e-a794-4921-83a5-725ba464a256', '30000000-0000-4000-8000-000000000009', 'az', 'code', 12, 'Nümunə 3: addım (step) və geriyə sayım', '{"language":"python","filename":"range_step.py","code":"for i in range(0, 10, 3):\n    print(i)\nprint(\"Geri sayım:\")\nfor i in range(5, 0, -1):\n    print(i)\nprint(\"Start!\")","expected_output":"0\n3\n6\n9\nGeri sayım:\n5\n4\n3\n2\n1\nStart!"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('071fdc8d-c1eb-4e1b-8c54-9e5178d63a6e', '30000000-0000-4000-8000-000000000009', 'az', 'explanation', 13, 'Sətir-sətir izah və İcra addımları', '{"text":"Birinci dövr 3-3 irəliləyir, ikinci dövr isə mənfi addımla geriyə sayır.","steps":[{"line":1,"note":"Sətir 1: range(0, 10, 3) 0-dan başlayır, hər dəfə 3 artır: 0, 3, 6, 9. Sonrakı 12 olardı, o isə 10-dan böyükdür, ona görə dayanır."},{"line":2,"note":"Sətir 2: i-ni çap edir. İcra izi: i = 0, 3, 6, 9."},{"line":3,"note":"Sətir 3: girintisizdir, birinci dövr bitəndən sonra bir dəfə işləyir."},{"line":4,"note":"Sətir 4: range(5, 0, -1) 5-dən başlayır, hər dəfə 1 azalır və 0-a çatmadan dayanır: 5, 4, 3, 2, 1. 0 daxil olmur."},{"line":5,"note":"Sətir 5: İcra izi: i = 5, 4, 3, 2, 1."},{"line":6,"note":"Sətir 6: sayım bitəndən sonra \"Start!\" çap olunur."}]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('27c5e884-c11f-488a-89cc-25eabb4120d5', '30000000-0000-4000-8000-000000000009', 'az', 'code', 14, 'Nümunə 4: cəm yığmaq (akkumulyator)', '{"language":"python","filename":"cem_yigici.py","code":"cem = 0\nfor i in range(1, 6):\n    cem = cem + i\n    print(f\"i = {i}, cem = {cem}\")\nprint(f\"Yekun cəm: {cem}\")","expected_output":"i = 1, cem = 1\ni = 2, cem = 3\ni = 3, cem = 6\ni = 4, cem = 10\ni = 5, cem = 15\nYekun cəm: 15"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('bccfafde-6000-441f-8b34-0511b1a312eb', '30000000-0000-4000-8000-000000000009', 'az', 'explanation', 15, 'Sətir-sətir izah və İcra addımları', '{"text":"1+2+3+4+5 cəmini tapırıq. cem dəyişəni nəticəni yığır, ona görə dövrdən əvvəl 0 olaraq yaradılır.","steps":[{"line":1,"note":"Sətir 1: cem = 0. Hələ heç nə toplanmayıb, ona görə 0-dan başlayırıq. Bu sətir dövrdən kənardadır, yoxsa hər təkrarda cem sıfırlanardı."},{"line":2,"note":"Sətir 2: i 1, 2, 3, 4, 5 dəyərlərini alacaq."},{"line":3,"note":"Sətir 3: cem = cem + i. Python əvvəlcə sağ tərəfi hesablayır (köhnə cem + i), sonra nəticəni cem-ə yazır."},{"line":4,"note":"Sətir 4: hər təkrarın sonunda i və cem çap olunur."},{"line":3,"note":"İcra izi: i = 1: cem = 0 + 1 = 1. i = 2: cem = 1 + 2 = 3. i = 3: cem = 3 + 3 = 6. i = 4: cem = 6 + 4 = 10. i = 5: cem = 10 + 5 = 15."},{"line":5,"note":"Sətir 5: girintisizdir, dövr bitəndən sonra bir dəfə işləyir və yekun cəmi çap edir."}]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('e6a0d5cc-f84e-4cb7-8c82-e74169495c11', '30000000-0000-4000-8000-000000000009', 'az', 'code', 16, 'Nümunə 5: mətnin hərflərini gəzmək', '{"language":"python","filename":"metn_uzerinde.py","code":"metn = \"banan\"\nsay = 0\nfor harf in metn:\n    if harf == \"a\":\n        say = say + 1\n    print(f\"harf = {harf}, say = {say}\")\nprint(f\"a hərfi {say} dəfə var\")","expected_output":"harf = b, say = 0\nharf = a, say = 1\nharf = n, say = 1\nharf = a, say = 2\nharf = n, say = 2\na hərfi 2 dəfə var"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('8a8b1bee-60b6-45a1-8bd4-6a6b21b164f1', '30000000-0000-4000-8000-000000000009', 'az', 'explanation', 17, 'Sətir-sətir izah və İcra addımları', '{"text":"for dövrü təkcə ədədlərlə yox, mətnlə də işləyir. Burada \"banan\" sözündəki a hərflərini sayırıq.","steps":[{"line":1,"note":"Sətir 1: metn dəyişəninə \"banan\" yazılır."},{"line":2,"note":"Sətir 2: say = 0. Hələ heç bir a görməmişik. Bu da bir akkumulyatordur."},{"line":3,"note":"Sətir 3: harf dəyişəni mətnin hərflərini soldan sağa bir-bir alır: b, a, n, a, n."},{"line":4,"note":"Sətir 4: if ilə yoxlayırıq: hazırkı hərf \"a\"-dırmı? Bu sətir də dövrün içindədir."},{"line":5,"note":"Sətir 5: yalnız şərt doğru olanda işləyir (iki səviyyə girinti). say bir vahid artır."},{"line":6,"note":"Sətir 6: if-dən kənardadır (bir səviyyə girinti), ona görə hər hərf üçün işləyir."},{"line":3,"note":"İcra izi: harf = b → a deyil, say = 0. harf = a → say = 1. harf = n → say = 1. harf = a → say = 2. harf = n → say = 2."},{"line":7,"note":"Sətir 7: dövrdən sonra yekun nəticəni çap edir."}]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('3bc9f0cd-42ca-4f5b-8cdf-e1ef99fcfb21', '30000000-0000-4000-8000-000000000009', 'az', 'note', 18, 'Dövr dəyişəninin adı', '{"text":"Dövr dəyişəninin adını özün seçə bilərsən: `i`, `say`, `harf`, `gun`. Ədədlər üçün adətən `i` yazılır, amma mənalı ad kodu daha oxunaqlı edir. Əgər dəyişənin dəyərindən dövrün içində istifadə etmirsənsə, yenə də yazmalısan — sintaksis bunu tələb edir."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('39be7671-ac09-4fca-8ae1-969de6b53730', '30000000-0000-4000-8000-000000000009', 'az', 'warning', 19, 'Xəta 1: sətrin sonunda iki nöqtəni unutmaq', '{"text":"for sətrinin sonunda `:` yazılmalıdır. Onsuz Python dövrün harada başladığını anlamır.","common_mistake":"for i in range(3)\n    print(i)","why_it_happens":"Python for sətrinin sonunda iki nöqtə gözləyir. O olmadığı üçün kodu oxuya bilmir və SyntaxError (yazılış qaydası xətası) verir.","corrected_code":"for i in range(3):\n    print(i)","expected_error":"SyntaxError"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('1c688398-bab6-4ceb-8c7d-3f4ca53da691', '30000000-0000-4000-8000-000000000009', 'az', 'warning', 20, 'Xəta 2: bədəni girintisiz yazmaq', '{"text":"Dövrün içində təkrarlanmalı sətir içəri çəkilməyibsə, Python bədənin harada olduğunu bilmir.","common_mistake":"for i in range(3):\nprint(i)","why_it_happens":"Python dövrün bədənini yalnız girinti ilə tanıyır. for sətrindən sonra içəri çəkilmiş sətir gözləyir, tapmayanda IndentationError (girinti xətası) verir.","corrected_code":"for i in range(3):\n    print(i)","expected_error":"IndentationError"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('5e0c8b46-05b7-4272-8a95-2e991965b575', '30000000-0000-4000-8000-000000000009', 'az', 'warning', 21, 'Xəta 3: bir vahid səhv (son ədəd daxil olmur)', '{"text":"Bu xəta proqramı çökdürmür, amma səhv nəticə verir. 1-dən 5-ə qədər çap etmək istəyirik, lakin range(1, 5) yazırıq.","common_mistake":"for i in range(1, 5):\n    print(i)","why_it_happens":"range(1, 5) yalnız 1, 2, 3, 4 verir, çünki stop (5) daxil olmur. 5-i də almaq üçün stop-u bir vahid böyük yazmaq lazımdır. Belə xətalara \"off-by-one\" (bir vahid səhv) deyilir.","corrected_code":"for i in range(1, 6):\n    print(i)"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('f9a4c994-1613-4b79-8f6e-02567281daa6', '30000000-0000-4000-8000-000000000009', 'az', 'warning', 22, 'Xəta 4: input() nəticəsini ədədə çevirməmək', '{"text":"range() tam ədəd tələb edir, input() isə həmişə mətn qaytarır.","common_mistake":"n = input()\nfor i in range(n):\n    print(i)","why_it_happens":"input() \"3\" kimi mətn qaytarır, 3 ədədini yox. range() isə mətnlə işləyə bilmir və TypeError verir. Həll: int(input()).","corrected_code":"n = int(input())\nfor i in range(n):\n    print(i)","expected_error":"TypeError","verify_stdin":"3"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('913a88cd-4db7-4e34-8707-068df62fbf9b', '30000000-0000-4000-8000-000000000009', 'az', 'exercise', 23, 'Praktik Tapşırıq: 1-dən N-ə qədər çap et', '{"display_mode":"inline"}'::jsonb, '52000bc8-56d3-4707-873a-386ea39ebe9f', NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('46dcf79f-8523-41f9-8709-9aa20ceba453', '30000000-0000-4000-8000-000000000009', 'az', 'explanation', 24, 'Həll və izah: 1-dən N-ə qədər çap et', '{"text":"Əvvəlcə tapşırığı özün həll etməyə çalış. Ancaq ilişəndə və ya yoxlamaq istəyəndə aşağıdakı həllə bax.","language":"python","reveal_title":"Həlli və izahı göstər","reveal_code":"n = int(input())\nfor i in range(1, n + 1):\n    print(i)","reveal_explanation":"N daxil olsun deyə stop kimi n + 1 yazırıq, çünki range stop-u daxil etmir. Dövr dəyişəni i 1-dən n-ə qədər dəyər alır və hər dəfə çap olunur. n = 3 üçün: range(1, 4) → i = 1, 2, 3.","verify_stdin":"3"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('afb64098-c7b9-40a1-8d35-c86e13775909', '30000000-0000-4000-8000-000000000009', 'az', 'exercise', 25, 'Praktik Tapşırıq: Geriyə sayım', '{"display_mode":"inline"}'::jsonb, '4048cc8e-5646-43a2-82d2-c7395f442f3d', NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('500a5ca9-faae-4c5a-8a43-08f4fe716cad', '30000000-0000-4000-8000-000000000009', 'az', 'explanation', 26, 'Həll və izah: Geriyə sayım', '{"text":"Əvvəlcə tapşırığı özün həll etməyə çalış. Ancaq ilişəndə və ya yoxlamaq istəyəndə aşağıdakı həllə bax.","language":"python","reveal_title":"Həlli və izahı göstər","reveal_code":"n = int(input())\nfor i in range(n, 0, -1):\n    print(i)\nprint(\"Başladı!\")","reveal_explanation":"Geriyə saymaq üçün addım -1 olmalıdır: range(n, 0, -1). n-dən başlayır, hər dəfə 1 azalır və 0-a çatmadan dayanır, yəni sonuncu ədəd 1 olur. \"Başladı!\" sətri girintisizdir, deməli dövr bitəndən sonra bir dəfə çap olunur.","verify_stdin":"3"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('0cd8d219-7a49-4212-80cd-e5bc9d50ca34', '30000000-0000-4000-8000-000000000009', 'az', 'exercise', 27, 'Praktik Tapşırıq: 1-dən N-ə qədər cüt ədədlərin cəmi', '{"display_mode":"inline"}'::jsonb, '04a520f2-e753-46fc-80ed-b90c247709ae', NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('e655d5a9-0fb5-48e1-8efa-b8feb63bc1c4', '30000000-0000-4000-8000-000000000009', 'az', 'explanation', 28, 'Həll və izah: 1-dən N-ə qədər cüt ədədlərin cəmi', '{"text":"Əvvəlcə tapşırığı özün həll etməyə çalış. Ancaq ilişəndə və ya yoxlamaq istəyəndə aşağıdakı həllə bax.","language":"python","reveal_title":"Həlli və izahı göstər","reveal_code":"n = int(input())\ncem = 0\nfor i in range(2, n + 1, 2):\n    cem = cem + i\nprint(cem)","reveal_explanation":"range(2, n + 1, 2) 2-dən başlayır və 2-2 irəliləyir, yəni yalnız cüt ədədləri verir. n daxil olsun deyə stop n + 1 yazılır. cem = 0 dövrdən əvvəl yaradılır, hər təkrarda cem = cem + i ilə cüt ədəd əlavə olunur. n = 6 üçün: 0+2=2, 2+4=6, 6+6=12. n = 1 olanda range(2, 2, 2) boşdur, dövr heç işləmir və cem 0 qalır.","verify_stdin":"6"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('6ee22b53-144d-489b-878c-2c53d535814f', '30000000-0000-4000-8000-000000000009', 'az', 'exercise', 29, 'Praktik Tapşırıq: Sait hərfləri say', '{"display_mode":"inline"}'::jsonb, '75416472-99bd-4906-8bbc-64023d0cb6fd', NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('fd016210-2731-40ec-802f-859427d24763', '30000000-0000-4000-8000-000000000009', 'az', 'explanation', 30, 'Həll və izah: Sait hərfləri say', '{"text":"Əvvəlcə tapşırığı özün həll etməyə çalış. Ancaq ilişəndə və ya yoxlamaq istəyəndə aşağıdakı həllə bax.","language":"python","reveal_title":"Həlli və izahı göstər","reveal_code":"soz = input()\nsay = 0\nfor harf in soz:\n    if harf in \"aeəıioöuü\":\n        say = say + 1\nprint(say)","reveal_explanation":"Dövr sözün hər hərfini harf dəyişəninə verir. if harf in \"aeəıioöuü\" hərfin saitlər mətninin içində olub-olmadığını yoxlayır. Doğrudursa say 1 artır. \"kitab\" üçün: k (yox), i (say=1), t (yox), a (say=2), b (yox) → 2. \"mmm\" üçün heç bir sait yoxdur, cavab 0.","verify_stdin":"kitab"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('d30b2f5f-9e9d-4c86-8326-ee0acea7c5de', '30000000-0000-4000-8000-000000000009', 'az', 'explanation', 31, 'Çətin tapşırıq: faktorial', '{"text":"Müstəqil düşün. İstifadəçi N ədədi daxil edir (N ≥ 1). 1·2·3·…·N hasilini (N faktorial) tap və çap et.\n\nMəsələn N = 5 üçün 1·2·3·4·5 = 120.\n\nİpucu: cəm yığmağa bənzəyir, amma bu dəfə hasil yığırıq. Başlanğıc dəyər nə olmalıdır? Əgər 0 yazsan, nə baş verər?","language":"python","reveal_title":"Əvvəlcə özün cəhd et — Nümunə həlli və izahı göstər","reveal_code":"n = int(input())\nhasil = 1\nfor i in range(1, n + 1):\n    hasil = hasil * i\nprint(hasil)","verify_stdin":"5","reveal_explanation":"Hasil yığanda başlanğıc dəyər 1 olmalıdır, çünki 1 vurmada neytraldır (x * 1 = x). Başlanğıcı 0 yazsaq, 0 vurulan hər şey 0 olar. İcra izi (N = 5): hasil = 1. i = 1: 1·1 = 1. i = 2: 1·2 = 2. i = 3: 2·3 = 6. i = 4: 6·4 = 24. i = 5: 24·5 = 120. Dövr bitir və 120 çap olunur."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('49bb860d-bbe7-4751-8953-57229c616f41', '30000000-0000-4000-8000-000000000009', 'az', 'quiz', 32, 'Dərs 4.1 üzrə qısa test', '{"display_mode":"inline"}'::jsonb, NULL, '9dad2078-9269-498f-8464-152ab9987390', true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('3baccb06-1d5c-415d-8119-a2009a3ff225', '30000000-0000-4000-8000-000000000009', 'az', 'summary', 33, 'Dərsin Xülasəsi', '{"key_takeaways":["for dövrü təkrarların sayı məlum olanda işlədilir.","range(stop), range(start, stop), range(start, stop, step) — stop heç vaxt daxil olmur.","Mənfi addım (məsələn -1) geriyə saymağa imkan verir.","Dövrün bədəni girinti ilə təyin olunur və for sətri : ilə bitir.","Cəm üçün cem = 0, hasil üçün hasil = 1 ilə başlayırıq və dövrdə yeniləyirik.","for harf in metn ilə mətnin hərflərini gəzmək olar."],"completion_criteria":["range()-in üç formasını və hansı ədədləri verdiyini izah edə bilirəm.","Dövr dəyişəninin hər təkrarda dəyərini kağız üzərində izləyə bilirəm.","Cəm yığan dövr yaza bilirəm.","Tapşırıqların hamısını yerinə yetirmişəm və testi keçmişəm."],"next_step_hint":"for dövrü təkrarların sayı məlum olanda yaxşıdır. Bəs sayı əvvəlcədən bilmiriksə? Məsələn istifadəçi 0 yazana qədər ədəd oxumaq lazımdırsa. Növbəti dərsdə şərt doğru olduqca işləyən while dövrünü öyrənəcəyik."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('e5f35a07-80bb-4859-8277-c0b3bccbfa3b', '48693cb3-121b-441e-84f6-bb120070f3fd', 'az', 'paragraph', 1, 'Niyə bu mövzunu öyrənirik?', '{"text":"Həyatda çox işin neçə dəfə təkrarlanacağını əvvəlcədən bilmirik. \"Şorba qaynayana qədər qarışdır\", \"istifadəçi düzgün parol yazana qədər soruş\" — burada təkrarların sayı məlum deyil, yalnız dayanma şərti məlumdur. Məhz belə hallar üçün while dövrü var.","objectives":["while dövrünün necə işlədiyini izah etmək: şərt hər təkrardan əvvəl yoxlanılır","Sayğaclı while dövrü yazmaq","Akkumulyator (cəm) ilə while dövrü yazmaq","İstifadəçi daxil etməsi ilə idarə olunan dövr yazmaq (məsələn 0 və ya \"bitdi\" yazanda dayanmaq)","Sonsuz dövrün niyə yaranlığını bilmək və ondan qaçmaq","for və while arasında düzgün seçim etmək"],"prerequisites":["Dərs 4.1: for dövrü və range()","Müqayisə operatorları (<, <=, ==, !=) və True/False","input() və int()"]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('15368e2a-4dd9-4091-81d3-02dbd9ed5a44', '48693cb3-121b-441e-84f6-bb120070f3fd', 'az', 'heading', 2, NULL, '{"level":2,"text":"while dövrü nədir? Çox sadə izah"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('34421551-19a4-4a68-8a37-415a74dcd96a', '48693cb3-121b-441e-84f6-bb120070f3fd', 'az', 'paragraph', 3, NULL, '{"text":"**while** sözü \"…olduqca\" deməkdir. While dövrü belə işləyir: Python şərtə baxır. Şərt **True** (doğru) olsa, bədəni bir dəfə icra edir və yenidən şərtə qayıdır. Şərt **False** (yalan) olanda dövr bitir və proqram dövrdən sonrakı sətirlə davam edir.\n\n**Şərt** — nəticəsi True və ya False olan ifadədir, məsələn `sayac <= 5`.\n\n**Sayğac (counter)** — neçənci təkrarda olduğumuzu saxlayan dəyişəndir, məsələn `sayac = 1`. Hər təkrarda onu özümüz artırmalıyıq: `sayac = sayac + 1`.\n\n**Sonsuz dövr** — heç vaxt bitməyən dövrdür. Şərt həmişə True qalanda baş verir. Ən çox səbəb: şərtdə iştirak edən dəyişəni dövrün içində dəyişməyi unutmaq.\n\n**Gözətçi (sentinel) dəyər** — istifadəçinin \"bitirmək istəyirəm\" demək üçün yazdığı xüsusi dəyərdir (məsələn 0 və ya \"bitdi\")."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('30bfd7ca-6fa2-4e8d-8722-fd4621f57a05', '48693cb3-121b-441e-84f6-bb120070f3fd', 'az', 'example', 4, 'Real həyat bənzətməsi: stəkanı doldurmaq', '{"scenario":"Stəkana su tökürsən. Hər dəfə soruşursan: \"Stəkan hələ dolmayıb?\" Dolmayıbsa, bir az da tökürsən və yenə baxırsan. Dolanda dayanırsan. Neçə dəfə tökəcəyini əvvəlcədən bilmirsən — yalnız \"dolana qədər\" qaydasını bilirsən.","language":"python","walkthrough":"Bu bənzətmədir. Real fərq: Python \"stəkanın dolduğunu\" özü görmür. Sən şərtdə istifadə olunan dəyişəni dövrün içində özün yeniləməlisən. Əgər dəyişən dəyişmirsə, şərt heç vaxt False olmur və dövr sonsuz davam edir. Həmçinin şərt yalnız bədənin əvvəlində yoxlanılır: bədənin ortasında şərt False olsa belə, bədənin qalan sətirləri sona qədər icra olunur."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('bf2c4519-72cf-40f2-82f6-fad845e41b42', '48693cb3-121b-441e-84f6-bb120070f3fd', 'az', 'heading', 5, NULL, '{"level":2,"text":"Texniki izah: while-ın icra qaydası"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('bceaec1d-8c97-4e88-8809-2b892a44ea7f', '48693cb3-121b-441e-84f6-bb120070f3fd', 'az', 'paragraph', 6, NULL, '{"text":"**Sintaksis:** `while şərt:` sətri iki nöqtə ilə bitir, bədən girintili yazılır.\n\n**İcra qaydası:**\n1. Şərt yoxlanılır.\n2. True-dursa, bədənin hamısı icra olunur, sonra 1-ci addıma qayıdılır.\n3. False-dursa, dövr bitir.\n\nƏgər şərt ilk yoxlamada False-dursa, bədən **heç bir dəfə** işləmir.\n\n**Sayğaclı while üçün üç hissə lazımdır:**\n- dövrdən əvvəl başlanğıc dəyər (`sayac = 1`),\n- şərt (`while sayac <= 5:`),\n- bədənin içində yeniləmə (`sayac = sayac + 1`).\nBu üçündən biri çatışmasa, ya NameError, ya sonsuz dövr, ya da yanlış say alınır.\n\n**Input ilə idarə olunan dövr:** ilk dəyəri dövrdən əvvəl oxuyuruq, dövrün sonunda isə yenisini oxuyuruq. Beləliklə şərt həmişə ən son daxil edilmiş dəyərə baxır.\n\n**for yoxsa while?** Təkrarların sayı əvvəlcədən məlumdursa (1-dən 10-a qədər, mətnin hər hərfi) — **for**. Sayı məlum deyil, dayanma şərti məlumdur (istifadəçi 0 yazana qədər, ədəd 1-ə düşənə qədər) — **while**.\n\n**Sonsuz dövrdən çıxış:** əgər proqram donubsa, redaktorda dayandırma düyməsini bas. Yazarkən isə həmişə özündən soruş: \"Dövrün içində şərtə təsir edən nəsə dəyişirmi?\""}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('18d89479-fcd4-458a-83f6-37be3bf8f210', '48693cb3-121b-441e-84f6-bb120070f3fd', 'az', 'code', 7, 'while dövrünün ümumi forması', '{"language":"python","filename":"while_sintaksis.py","code":"sayac = 1\nwhile sayac <= 3:\n    print(sayac)\n    sayac = sayac + 1","expected_output":"1\n2\n3"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('89cf2bce-97b5-41d5-8f45-70585bcdb1c5', '48693cb3-121b-441e-84f6-bb120070f3fd', 'az', 'code', 8, 'Nümunə 1: sayğaclı dövr', '{"language":"python","filename":"while_sayac.py","code":"sayac = 1\nwhile sayac <= 5:\n    print(f\"Sayğac: {sayac}\")\n    sayac = sayac + 1\nprint(\"Dövr bitdi\")","expected_output":"Sayğac: 1\nSayğac: 2\nSayğac: 3\nSayğac: 4\nSayğac: 5\nDövr bitdi"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('4c8bd650-1b52-4170-8969-b58bb933edc5', '48693cb3-121b-441e-84f6-bb120070f3fd', 'az', 'explanation', 9, 'Sətir-sətir izah və İcra addımları', '{"text":"Bu, while dövrünün ən sadə forması: başlanğıc dəyər, şərt və yeniləmə.","steps":[{"line":1,"note":"Sətir 1: sayac 1-dən başlayır. Bu sətir dövrdən kənardadır və yalnız bir dəfə işləyir."},{"line":2,"note":"Sətir 2: hər təkrardan əvvəl sayac <= 5 yoxlanılır."},{"line":3,"note":"Sətir 3: bədən — sayğacın dəyərini çap edir."},{"line":4,"note":"Sətir 4: sayac-ı 1 artırır. Bu sətir olmasa sayac həmişə 1 qalar və dövr sonsuz olar."},{"line":2,"note":"İcra izi: sayac = 1 → şərt True → çap 1, sayac = 2. sayac = 2 → True → çap 2, sayac = 3. sayac = 3 → çap 3, sayac = 4. sayac = 4 → çap 4, sayac = 5. sayac = 5 → 5 <= 5 True → çap 5, sayac = 6. sayac = 6 → 6 <= 5 False → dövr bitir."},{"line":5,"note":"Sətir 5: dövr bitəndən sonra işləyir."}]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('9e61a6ff-afe0-4819-82b4-2988d36ebaff', '48693cb3-121b-441e-84f6-bb120070f3fd', 'az', 'code', 10, 'Nümunə 2: cəm yığan while dövrü', '{"language":"python","filename":"while_cem.py","code":"cem = 0\neded = 1\nwhile cem < 20:\n    cem = cem + eded\n    print(f\"eded = {eded}, cem = {cem}\")\n    eded = eded + 1\nprint(f\"Son cəm: {cem}\")","expected_output":"eded = 1, cem = 1\neded = 2, cem = 3\neded = 3, cem = 6\neded = 4, cem = 10\neded = 5, cem = 15\neded = 6, cem = 21\nSon cəm: 21"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('c99e7bdb-8b55-4799-8a13-04187ccdfaef', '48693cb3-121b-441e-84f6-bb120070f3fd', 'az', 'explanation', 11, 'Sətir-sətir izah və İcra addımları', '{"text":"1, 2, 3... ədədlərini cəmi 20-ni keçənə qədər toplayırıq. Neçə ədəd lazım olacağını əvvəlcədən bilmirik, ona görə while münasibdir.","steps":[{"line":1,"note":"Sətir 1: cem = 0, yığıcı."},{"line":2,"note":"Sətir 2: eded = 1, növbəti toplanacaq ədəd."},{"line":3,"note":"Sətir 3: cem 20-dən kiçik olduqca təkrarla."},{"line":4,"note":"Sətir 4: cem-ə hazırkı eded əlavə olunur."},{"line":5,"note":"Sətir 5: hazırkı eded və cem çap olunur."},{"line":6,"note":"Sətir 6: eded 1 artır. Bu yeniləmə olmasa həmişə 1 toplanardı."},{"line":3,"note":"İcra izi: (cem=0) 0<20 True: cem=1, eded→2. (1<20): cem=3, eded→3. (3<20): cem=6, eded→4. (6<20): cem=10, eded→5. (10<20): cem=15, eded→6. (15<20): cem=21, eded→7. (21<20) False → dövr bitir. Diqqət: cem 20-də dayanmadı, 21 oldu, çünki şərt yalnız təkrarın əvvəlində yoxlanılır."},{"line":7,"note":"Sətir 7: son cəm 21 çap olunur."}]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('b6e6a6c4-accc-4367-8aee-fea2a264a9cf', '48693cb3-121b-441e-84f6-bb120070f3fd', 'az', 'code', 12, 'Nümunə 3: istifadəçi 0 yazana qədər ədədləri topla', '{"language":"python","filename":"while_sentinel_eded.py","code":"cem = 0\neded = int(input(\"Ədəd (bitirmək üçün 0): \"))\nwhile eded != 0:\n    cem = cem + eded\n    eded = int(input(\"Ədəd (bitirmək üçün 0): \"))\nprint(f\"Cəm: {cem}\")","expected_output":"Ədəd (bitirmək üçün 0): 5\nƏdəd (bitirmək üçün 0): 3\nƏdəd (bitirmək üçün 0): 2\nƏdəd (bitirmək üçün 0): 0\nCəm: 10","verify_stdin":"5\n3\n2\n0"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('ec2bfab7-e3a6-421b-810d-6239df7ba440', '48693cb3-121b-441e-84f6-bb120070f3fd', 'az', 'explanation', 13, 'Sətir-sətir izah və İcra addımları', '{"text":"Burada təkrarların sayı istifadəçidən asılıdır. 0 yazılması \"bitirmək\" siqnalıdır (gözətçi dəyər). Çıxışdakı hər sətirdə sual mətni və istifadəçinin yazdığı ədəd birlikdə görünür.","steps":[{"line":1,"note":"Sətir 1: cem = 0."},{"line":2,"note":"Sətir 2: ilk ədəd dövrdən əvvəl oxunur ki, şərt yoxlanılanda eded artıq mövcud olsun."},{"line":3,"note":"Sətir 3: eded 0-dan fərqli olduqca təkrarla (!= \"bərabər deyil\" deməkdir)."},{"line":4,"note":"Sətir 4: ədəd cem-ə əlavə olunur."},{"line":5,"note":"Sətir 5: yeni ədəd oxunur. Bu, \"yeniləmə\" addımıdır. Bunsuz eded dəyişməz və dövr sonsuz olardı."},{"line":3,"note":"İcra izi (yazılanlar 5, 3, 2, 0): eded = 5 → cem = 5, oxu 3. eded = 3 → cem = 8, oxu 2. eded = 2 → cem = 10, oxu 0. eded = 0 → şərt False → dövr bitir."},{"line":6,"note":"Sətir 6: Cəm: 10 çap olunur. 0 cəmə daxil edilmədi, çünki dövr bədənə girmədi."}]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('43d53e81-87d3-452f-8092-bbb025f3652d', '48693cb3-121b-441e-84f6-bb120070f3fd', 'az', 'code', 14, 'Nümunə 4: "bitdi" sözünə qədər söz qəbul et', '{"language":"python","filename":"while_sentinel_soz.py","code":"say = 0\nsoz = input(\"Söz yaz (dayandırmaq üçün bitdi): \")\nwhile soz != \"bitdi\":\n    say = say + 1\n    print(f\"Qəbul edildi: {soz.upper()}\")\n    soz = input(\"Söz yaz (dayandırmaq üçün bitdi): \")\nprint(f\"Cəmi {say} söz yazdınız\")","expected_output":"Söz yaz (dayandırmaq üçün bitdi): alma\nQəbul edildi: ALMA\nSöz yaz (dayandırmaq üçün bitdi): nar\nQəbul edildi: NAR\nSöz yaz (dayandırmaq üçün bitdi): bitdi\nCəmi 2 söz yazdınız","verify_stdin":"alma\nnar\nbitdi"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('36cf884c-50b8-4ce0-8493-763dea279e67', '48693cb3-121b-441e-84f6-bb120070f3fd', 'az', 'explanation', 15, 'Sətir-sətir izah və İcra addımları', '{"text":"Eyni ideya, amma gözətçi dəyər mətndir. Sözlərin sayını da hesablayırıq.","steps":[{"line":1,"note":"Sətir 1: say = 0 — qəbul edilən sözlərin sayğacı."},{"line":2,"note":"Sətir 2: ilk söz dövrdən əvvəl oxunur."},{"line":3,"note":"Sətir 3: söz \"bitdi\"-dən fərqli olduqca davam et."},{"line":4,"note":"Sətir 4: say 1 artır."},{"line":5,"note":"Sətir 5: söz böyük hərflərlə çap olunur (upper() mətni böyük hərflərə çevirir)."},{"line":6,"note":"Sətir 6: növbəti söz oxunur."},{"line":3,"note":"İcra izi: soz = \"alma\" → say = 1, çap ALMA, oxu \"nar\". soz = \"nar\" → say = 2, çap NAR, oxu \"bitdi\". soz = \"bitdi\" → şərt False → dövr bitir."},{"line":7,"note":"Sətir 7: \"bitdi\" sayılmadı, ona görə nəticə 2-dir."}]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('d17b6454-64e2-4469-86c5-1c994431cc0b', '48693cb3-121b-441e-84f6-bb120070f3fd', 'az', 'code', 16, 'Nümunə 5: while nə vaxt for-dan yaxşıdır? Neçə dəfə yarıya bölmək olar?', '{"language":"python","filename":"while_yariya_bol.py","code":"eded = 100\naddim = 0\nwhile eded > 1:\n    eded = eded // 2\n    addim = addim + 1\n    print(f\"addim = {addim}, eded = {eded}\")","expected_output":"addim = 1, eded = 50\naddim = 2, eded = 25\naddim = 3, eded = 12\naddim = 4, eded = 6\naddim = 5, eded = 3\naddim = 6, eded = 1"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('b5a75b1c-2896-4629-8af0-336e3e19bab8', '48693cb3-121b-441e-84f6-bb120070f3fd', 'az', 'explanation', 17, 'Sətir-sətir izah və İcra addımları', '{"text":"100-ü 1-ə düşənə qədər tam bölmə (//) ilə yarıya bölürük. Neçə addım lazım olacağını əvvəlcədən bilmirik — bu, while üçün tipik haldır.","steps":[{"line":1,"note":"Sətir 1: başlanğıc ədəd 100."},{"line":2,"note":"Sətir 2: addım sayğacı."},{"line":3,"note":"Sətir 3: ədəd 1-dən böyük olduqca təkrarla."},{"line":4,"note":"Sətir 4: // tam bölmədir, nəticənin kəsr hissəsi atılır (25 // 2 = 12). Bu sətir eded-i dəyişir, ona görə dövr bir gün bitəcək."},{"line":5,"note":"Sətir 5: addım sayğacı artır."},{"line":6,"note":"Sətir 6: addım və yeni ədəd çap olunur."},{"line":3,"note":"İcra izi: 100 → 50 → 25 → 12 → 6 → 3 → 1. Ədəd 1 olanda 1 > 1 False olur və dövr dayanır. Cəmi 6 addım. for istifadə etsək, 6-nı əvvəlcədən bilməli idik."}]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('58a3e3d5-d903-49b5-8424-8b7d6b8bc8a5', '48693cb3-121b-441e-84f6-bb120070f3fd', 'az', 'note', 18, 'Sonsuz dövr: nə baş verir və necə qaçmaq olar', '{"text":"Sonsuz dövrün ən tipik halı: `sayac = 1` yazıb `while sayac <= 3:` ilə dövr qurmaq, amma bədəndə `sayac = sayac + 1` yazmamaq. Onda sayac həmişə 1 qalır, `1 <= 3` həmişə True olur və proqram dayanmır. Qaçmaq üçün üç qayda: (1) başlanğıc dəyəri dövrdən əvvəl ver, (2) şərtdəki dəyişəni bədənin içində yenilə, (3) yenilənmənin şərti nəhayət False edəcəyinə əmin ol (məsələn sayğac artırırsansa, şərt \"kiçikdir\" yox, \"böyükdür\" olmasın)."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('c1ebdedf-d268-4800-8f61-ee0be6d18b4f', '48693cb3-121b-441e-84f6-bb120070f3fd', 'az', 'warning', 19, 'Xəta 1: sayğacı yeniləməyi unutmaq (sonsuz dövr səbəbi)', '{"text":"Sayğac dəyişmirsə, şərt həmişə True qalır və dövr heç vaxt bitmir. Proqramı donmasın deyə aşağıda yalnız nümayiş üçün \"təhlükəsizlik\" sayğacı əlavə olunub: o, dövrü 5 təkrardan sonra zorla dayandırır. Real proqramda bu olmasa dövr sonsuz davam edərdi.","common_mistake":"sayac = 1\ntehlukesizlik = 0\nwhile sayac <= 3 and tehlukesizlik < 5:\n    print(sayac)\n    tehlukesizlik = tehlukesizlik + 1","why_it_happens":"sayac dövrün içində heç dəyişmir, həmişə 1-dir. Ona görə sayac <= 3 hər dəfə True olur və 1 dəfələrlə çap olunur. Yalnız nümayiş üçün qoyulmuş tehlukesizlik sayğacı dövrü 5 təkrardan sonra dayandırdı. Əsl səhv: sayac = sayac + 1 sətri yoxdur.","corrected_code":"sayac = 1\nwhile sayac <= 3:\n    print(sayac)\n    sayac = sayac + 1"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('ee46502c-f27a-41b1-82d9-892c159c9d24', '48693cb3-121b-441e-84f6-bb120070f3fd', 'az', 'warning', 20, 'Xəta 2: dəyişəni əvvəlcədən yaratmamaq', '{"text":"Şərtdə istifadə olunan dəyişən dövrdən əvvəl mövcud olmalıdır.","common_mistake":"while sayac <= 3:\n    print(sayac)\n    sayac = sayac + 1","why_it_happens":"Python şərti yoxlayanda sayac adlı dəyişəni axtarır, amma onu heç yerdə yaratmamısan. Bu NameError verir. Həll: dövrdən əvvəl sayac = 1 yaz.","corrected_code":"sayac = 1\nwhile sayac <= 3:\n    print(sayac)\n    sayac = sayac + 1","expected_error":"NameError"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('48c0e08c-d2ec-42eb-8b89-68e3ed97acee', '48693cb3-121b-441e-84f6-bb120070f3fd', 'az', 'warning', 21, 'Xəta 3: input() nəticəsini ədədlə müqayisə etmək', '{"text":"input() mətn qaytarır. Mətni ədədlə < ilə müqayisə etmək olmaz.","common_mistake":"eded = input()\nwhile eded < 10:\n    print(eded)","why_it_happens":"eded burada \"5\" mətnidir, 5 ədədi deyil. Python mətnlə ədədi < ilə müqayisə edə bilmir və TypeError verir. Həll: int(input()).","corrected_code":"eded = int(input())\nwhile eded < 10:\n    print(eded)\n    eded = eded + 3","expected_error":"TypeError","verify_stdin":"5"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('47cd58ec-d670-483e-811b-acc1ece785b7', '48693cb3-121b-441e-84f6-bb120070f3fd', 'az', 'warning', 22, 'Xəta 4: şərtdə == əvəzinə tək = yazmaq', '{"text":"= mənimsətmədir, müqayisə üçün isə == işlədilir.","common_mistake":"eded = 5\nwhile eded = 0:\n    print(eded)","why_it_happens":"Tək = dəyişənə dəyər yazır, şərt kimi istifadə olunmur. Python bunu başa düşmür və SyntaxError verir. Bərabərlik yoxlamaq üçün == yaz, \"bərabər deyil\" üçün !=.","corrected_code":"eded = 5\nwhile eded != 0:\n    print(eded)\n    eded = eded - 1","expected_error":"SyntaxError"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('d4e07cfe-ce64-49dd-856f-5c4bd7782b05', '48693cb3-121b-441e-84f6-bb120070f3fd', 'az', 'exercise', 23, 'Praktik Tapşırıq: while ilə geriyə sayım', '{"display_mode":"inline"}'::jsonb, 'a6554e67-18cf-410d-89f1-57a8a4450ea3', NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('7e360dc1-09db-4cf4-8252-fca01749465a', '48693cb3-121b-441e-84f6-bb120070f3fd', 'az', 'explanation', 24, 'Həll və izah: while ilə geriyə sayım', '{"text":"Əvvəlcə tapşırığı özün həll etməyə çalış. Ancaq ilişəndə və ya yoxlamaq istəyəndə aşağıdakı həllə bax.","language":"python","reveal_title":"Həlli və izahı göstər","reveal_code":"n = int(input())\nwhile n >= 1:\n    print(n)\n    n = n - 1\nprint(\"Start\")","reveal_explanation":"Şərt n >= 1: n 1 və ya daha böyük olduqca çap et və n-i 1 azalt. n = 3 üçün: 3 çap, n=2. 2 çap, n=1. 1 çap, n=0. İndi 0 >= 1 False, dövr bitir və Start çap olunur. n = n - 1 sətri olmasa dövr sonsuz olardı.","verify_stdin":"3"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('78c0c0e9-6188-497c-856d-c2a611245fec', '48693cb3-121b-441e-84f6-bb120070f3fd', 'az', 'exercise', 25, 'Praktik Tapşırıq: 0 yazılana qədər ədədləri topla', '{"display_mode":"inline"}'::jsonb, '59414e31-0933-4ee6-885c-804d1ec8f6a1', NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('112e92b3-6413-4783-8324-3ef0af5eabda', '48693cb3-121b-441e-84f6-bb120070f3fd', 'az', 'explanation', 26, 'Həll və izah: 0 yazılana qədər ədədləri topla', '{"text":"Əvvəlcə tapşırığı özün həll etməyə çalış. Ancaq ilişəndə və ya yoxlamaq istəyəndə aşağıdakı həllə bax.","language":"python","reveal_title":"Həlli və izahı göstər","reveal_code":"cem = 0\neded = int(input())\nwhile eded != 0:\n    cem = cem + eded\n    eded = int(input())\nprint(cem)","reveal_explanation":"İlk ədəd dövrdən əvvəl oxunur. Dövr eded 0 olmadıqca işləyir: ədədi cem-ə əlavə edir və yenisini oxuyur. Test \"5, 3, 2, 0\": cem = 5, 8, 10; sonra 0 oxunur və dövr bitir. Yalnız 0 yazılanda dövr heç işləmir və cavab 0 olur. Mənfi ədədlər də cəmə düşür: -4 + 4 + 7 = 7.","verify_stdin":"5\n3\n2\n0"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('d8a581d4-1162-43cf-8eff-09e0a276fe63', '48693cb3-121b-441e-84f6-bb120070f3fd', 'az', 'exercise', 27, 'Praktik Tapşırıq: Ədədin rəqəmlərini say', '{"display_mode":"inline"}'::jsonb, '12164621-00e1-4e0b-8d06-dacf20f1a2a2', NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('032d7db2-15b5-40e8-8713-90b404dafd7b', '48693cb3-121b-441e-84f6-bb120070f3fd', 'az', 'explanation', 28, 'Həll və izah: Ədədin rəqəmlərini say', '{"text":"Əvvəlcə tapşırığı özün həll etməyə çalış. Ancaq ilişəndə və ya yoxlamaq istəyəndə aşağıdakı həllə bax.","language":"python","reveal_title":"Həlli və izahı göstər","reveal_code":"n = int(input())\nsay = 0\nwhile n > 0:\n    n = n // 10\n    say = say + 1\nprint(say)","reveal_explanation":"Hər təkrarda ədədin son rəqəmini silirik (n // 10) və sayğacı artırırıq. Ədəd 0 olanda dayanırıq. 12345: 1234 (say=1), 123 (2), 12 (3), 1 (4), 0 (5) → 5. Bir rəqəmli 7: 7 // 10 = 0, say = 1 → 1. 1000: 100, 10, 1, 0 → 4.","verify_stdin":"12345"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('e41fe4da-496e-4c3d-891f-f69d6ab0c5de', '48693cb3-121b-441e-84f6-bb120070f3fd', 'az', 'exercise', 29, 'Praktik Tapşırıq: Ən böyük ədədi tap', '{"display_mode":"inline"}'::jsonb, '6d728c51-9e54-4303-8c08-86113b605041', NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('6d6be020-008d-4160-85ba-64a149c9026e', '48693cb3-121b-441e-84f6-bb120070f3fd', 'az', 'explanation', 30, 'Həll və izah: Ən böyük ədədi tap', '{"text":"Əvvəlcə tapşırığı özün həll etməyə çalış. Ancaq ilişəndə və ya yoxlamaq istəyəndə aşağıdakı həllə bax.","language":"python","reveal_title":"Həlli və izahı göstər","reveal_code":"eded = int(input())\nen_boyuk = eded\nwhile eded != 0:\n    if eded > en_boyuk:\n        en_boyuk = eded\n    eded = int(input())\nprint(en_boyuk)","reveal_explanation":"Başlanğıcda ilk ədədi ən böyük hesab edirik. Dövrdə hər yeni ədəd hazırkı en_boyuk-dan böyükdürsə, en_boyuk-u yeniləyirik. Test \"3, 9, 4, 0\": en_boyuk = 3, 9 > 3 → 9, 4 > 9 deyil. Cavab 9. Dərhal 0 olanda dövr işləmir və en_boyuk = 0 çap olunur. en_boyuk-u 0 ilə başlatmaq da işləyərdi (müsbət ədədlər üçün), amma ilk ədədlə başlamaq ümumi və daha etibarlı üsuldur.","verify_stdin":"3\n9\n4\n0"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('6597418d-fb52-47e0-80f7-61001d28e9cf', '48693cb3-121b-441e-84f6-bb120070f3fd', 'az', 'explanation', 31, 'Çətin tapşırıq: qiymətlərin ortası', '{"text":"Müstəqil düşün. İstifadəçi qiymətlər daxil edir və sonda -1 yazır. Proqram `Orta: ...` şəklində qiymətlərin ədədi ortasını (cəm / say) çap etməlidir. -1 qiymət sayılmır. Heç bir qiymət daxil edilməyibsə `Qiymət daxil edilmədi` çap et (0-a bölmə xətası olmasın!).\n\nİpucu: iki akkumulyator lazımdır — cəm üçün və say üçün.","language":"python","reveal_title":"Əvvəlcə özün cəhd et — Nümunə həlli və izahı göstər","reveal_code":"cem = 0\nsay = 0\nqiymet = int(input())\nwhile qiymet != -1:\n    cem = cem + qiymet\n    say = say + 1\n    qiymet = int(input())\nif say == 0:\n    print(\"Qiymət daxil edilmədi\")\nelse:\n    print(f\"Orta: {cem / say}\")","verify_stdin":"80\n90\n70\n-1","reveal_explanation":"İki akkumulyator işlədirik: cem və say. Dövr -1 olmadıqca qiyməti cəmə əlavə edir, sayı 1 artırır və yeni qiymət oxuyur. Dövrdən sonra əvvəlcə say == 0 yoxlayırıq, çünki 0-a bölmək ZeroDivisionError verərdi. Test 80, 90, 70: cem = 240, say = 3, 240 / 3 = 80.0 (/ həmişə float qaytarır, ona görə 80.0 çap olunur)."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('3daed058-9a61-491b-8477-1141c7a44766', '48693cb3-121b-441e-84f6-bb120070f3fd', 'az', 'quiz', 32, 'Dərs 4.2 üzrə qısa test', '{"display_mode":"inline"}'::jsonb, NULL, '53b1b954-fdb8-4293-84d5-f89e4e8870e8', true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('84f6a701-f6f4-4508-8dbc-3587bb3a144a', '48693cb3-121b-441e-84f6-bb120070f3fd', 'az', 'summary', 33, 'Dərsin Xülasəsi', '{"key_takeaways":["while şərt True olduqca bədəni təkrarlayır; şərt hər təkrardan əvvəl yoxlanılır.","Sayğaclı while üçün başlanğıc dəyər, şərt və yeniləmə lazımdır.","Şərtdəki dəyişən bədəndə dəyişməzsə, dövr sonsuz olur.","Input ilə idarə olunan dövrdə ilk dəyər dövrdən əvvəl, növbəti dəyərlər dövrün sonunda oxunur.","Sayı məlum olanda for, sayı məlum olmayanda (şərtə görə) while seçilir."],"completion_criteria":["while dövrünün icra qaydasını (yoxla → icra et → yenidən yoxla) izah edə bilirəm.","Sonsuz dövrün səbəbini tapa və düzəldə bilirəm.","Gözətçi dəyərlə dayanan dövr yaza bilirəm.","Tapşırıqları və testi tamamlamışam."],"next_step_hint":"Bəzən dövrü şərtin dəyişməsini gözləmədən ortadan dayandırmaq (break) və ya cari təkrarı atlayıb növbətiyə keçmək (continue) lazım olur. Növbəti dərsdə bunları öyrənəcəyik."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('444e3fb3-fdcd-45e2-814a-6d72eace2032', 'cf17e462-4c6c-4830-89ed-e6cde6b46ce5', 'az', 'paragraph', 1, 'Niyə bu mövzunu öyrənirik?', '{"text":"Təsəvvür et ki, 1000 açardan hansının qapını açdığını yoxlayırsan. 3-cü açar qapını açdısa, qalan 997 açarı yoxlamağın mənası varmı? Xeyr, dərhal dayanmalısan! Və ya siyahıda bəzi yararsız sətirləri ötürüb növbətiyə keçməlisən. Python-da dövrün normal axışını dəyişmək üçün break (dayan, çıx) və continue (bu təkrarı ötür, növbətiyə keç) açar sözləri var.","objectives":["`break` ilə dövrü dərhal dayandırıb dövrdən sonrakı sətrə keçmək","`continue` ilə cari təkrarın qalan hissəsini atlayıb növbəti təkrara keçmək","`break` və `continue` arasındakı fərqi izləmə cədvəli ilə göstərmək","`while True:` və `break` şablonunu təhlükəsiz şəkildə yazmaq","`while` içində `continue` yazarkən sayğacı artırmağı unutmamaq"],"prerequisites":["Dərs 4.1: `for` dövrü və `range()`","Dərs 4.2: `while` dövrü və şərtlər"]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('4ced8cee-5f60-490c-8b1f-3146c7e9da24', 'cf17e462-4c6c-4830-89ed-e6cde6b46ce5', 'az', 'heading', 2, NULL, '{"level":2,"text":"break və continue nədir?"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('263de11e-890c-4451-89ab-a06b7b6ebc2f', 'cf17e462-4c6c-4830-89ed-e6cde6b46ce5', 'az', 'paragraph', 3, NULL, '{"text":"**break** — \"dövrü dərhal sındır və tamamilə çıx\" deməkdir. Python `break` görən kimi dövrün qalan təkrarlarını ləğv edir və birbaşa dövrdən sonrakı ilk sətrə düşür.\n\n**continue** — \"bu təkrarın qalan sətirlərini ötür, amma dövrdən çıxma — növbəti təkrara keç\" deməkdir.\n\n**while True: + break şablonu** — bəzən dayanma şərtini dövrün başlığında yox, dövrün ortasında (`input()` oxuyandan sonra) yoxlamaq daha rahat olur. Onda `while True:` yazırıq və uyğun anda `if ...: break` ilə çıxırıq."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('575f40b9-a635-431b-8738-ad0833cc7e75', 'cf17e462-4c6c-4830-89ed-e6cde6b46ce5', 'az', 'example', 4, 'Real həyat bənzətməsi: konveyer lentində yoxlama', '{"scenario":"Fabrikdə konveyer lenti ilə 10 alma gəlir. Əgər çürük alma görsən, onu kənara qoyub növbəti almaya baxırsan — bu **continue**-dur (lenti dayandırmırsan, sadəcə o almanı qablaşdırmırsan). Əgər lentdə daş görsən və maşın xarab ola bilərsə, təcili STOP düyməsini basıb lenti tam dayandırırsan — bu **break**-dir.","language":"python","walkthrough":"Texniki fərq: həm `break`, həm də `continue` yalnız öz olduğu dövrün cari təkrarında özündən aşağıda qalan sətirləri icra etmir. Fərq ondadır ki, `break` dövrü tam bitirir, `continue` isə dövrün başlığına qayıdır (`for`-da növbəti elementə keçir, `while`-da şərti yenidən yoxlayır)."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('9bf90e33-e805-4949-87e2-aea0ce25fe19', 'cf17e462-4c6c-4830-89ed-e6cde6b46ce5', 'az', 'heading', 5, NULL, '{"level":2,"text":"Texniki izah: icra axışı və təhlükəsizlik"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('925d966e-df8c-4dbb-8146-2ac950c2d541', 'cf17e462-4c6c-4830-89ed-e6cde6b46ce5', 'az', 'paragraph', 6, NULL, '{"text":"1) `break` yalnız `for` və ya `while` dövrünün içində yazıla bilər (dövrdən kənarda yazılması `SyntaxError` verir). İcra olunduqda dövr dərhal dayanır.\n2) `continue` də yalnız dövrün içində yazılır. `for` dövründə `continue` işləyəndə dövr dəyişəni avtomatik növbəti dəyəri alır. **Diqqət:** `while` dövründə sayğacı `continue`-dan aşağıda artırsanız, `continue` həmin artırma sətrini atlayacaq və sayğac dəyişmədiyi üçün **sonsuz dövr** yaranacaq!\n3) `while True:` yazılışında şərt həmişə `True` olduğu üçün dövr öz-özünə dayanmır; içəridə mütləq əlçatan bir `break` olmalıdır. Bu üsul Dərs 4.2-dəki `input()` təkrarını (bir dəfə dövrdən əvvəl, bir dəfə dövrün sonunda) aradan qaldırır."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('8abf6a24-5c2f-4163-8c4e-4a2a50907413', 'cf17e462-4c6c-4830-89ed-e6cde6b46ce5', 'az', 'code', 7, 'break və continue müqayisəsi', '{"language":"python","filename":"break_vs_continue.py","code":"print(\"--- break ---\")\nfor i in range(1, 5):\n    if i == 3:\n        break\n    print(i)\nprint(\"--- continue ---\")\nfor i in range(1, 5):\n    if i == 3:\n        continue\n    print(i)","expected_output":"--- break ---\n1\n2\n--- continue ---\n1\n2\n4"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('95b510c7-a77b-417b-81f2-2a8eb796ba5b', 'cf17e462-4c6c-4830-89ed-e6cde6b46ce5', 'az', 'code', 8, 'Nümunə 1: break ilə ilk uyğun ədəddə dayanmaq', '{"language":"python","filename":"break_axtaris.py","code":"for eded in range(10, 20):\n    if eded % 7 == 0:\n        print(f\"Tapıldı: {eded}\")\n        break\n    print(f\"Yoxlanıldı: {eded}\")\nprint(\"Axtarış bitdi\")","expected_output":"Yoxlanıldı: 10\nYoxlanıldı: 11\nYoxlanıldı: 12\nYoxlanıldı: 13\nTapıldı: 14\nAxtarış bitdi"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('371e8f24-cf74-4018-85d6-11174bace512', 'cf17e462-4c6c-4830-89ed-e6cde6b46ce5', 'az', 'explanation', 9, 'Sətir-sətir izah və İcra addımları', '{"text":"10-dan 19-a qədər 7-yə tam bölünən ilk ədədi axtarırıq. Tapılan kimi dayanırıq.","steps":[{"line":1,"note":"`eded` 10, 11, 12, 13 aldıqda `eded % 7 == 0` yalandır, ona görə `if` bloku işləmir və 5-ci sətir (\"Yoxlanıldı: ...\") çap olunur."},{"line":2,"note":"`eded = 14` olduqda `14 % 7 == 0` doğrudur."},{"line":3,"note":"\"Tapıldı: 14\" çap olunur."},{"line":4,"note":"`break` dövrü dərhal dayandırır: nə 5-ci sətir (\"Yoxlanıldı: 14\"), nə də 15..19 ədədləri işləyir."},{"line":6,"note":"İcra birbaşa dövrdən sonrakı 6-cı sətrə keçir."}]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('4c4c84ba-4e74-40c0-8845-86b187754e1a', 'cf17e462-4c6c-4830-89ed-e6cde6b46ce5', 'az', 'code', 10, 'Nümunə 2: continue ilə mənfi ədədləri ötürmək', '{"language":"python","filename":"continue_filtr.py","code":"cem = 0\nfor i in range(4):\n    x = int(input())\n    if x < 0:\n        print(\"Mənfi ədəd ötürüldü\")\n        continue\n    cem = cem + x\nprint(f\"Müsbətlərin cəmi: {cem}\")","expected_output":"10\n-5\nMənfi ədəd ötürüldü\n20\n-3\nMənfi ədəd ötürüldü\nMüsbətlərin cəmi: 30","verify_stdin":"10\n-5\n20\n-3"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('d2d1571f-2d41-436b-8228-d3d30baad27e', 'cf17e462-4c6c-4830-89ed-e6cde6b46ce5', 'az', 'explanation', 11, 'Sətir-sətir izah və İcra addımları', '{"text":"4 ədəd oxuyuruq, amma yalnız müsbət (və sıfır) olanları cəmə əlavə edirik.","steps":[{"line":2,"note":"1-ci təkrar (`i = 0`): `x = 10`. `10 < 0` yalandır, `cem = 10`."},{"line":4,"note":"2-ci təkrar (`i = 1`): `x = -5`. `-5 < 0` doğrudur: mesaj çap olunur və `continue` 7-ci sətri (`cem = cem + x`) atlayıb növbəti təkrara (`i = 2`) keçir."},{"line":7,"note":"3-cü təkrar (`i = 2`): `x = 20`, `cem = 10 + 20 = 30`. 4-cü təkrar (`i = 3`): `x = -3` ötürülür."},{"line":8,"note":"Dövr bitir, yekun cəm 30 çap olunur."}]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('8c8eef57-48c7-40fc-85f1-b17905818918', 'cf17e462-4c6c-4830-89ed-e6cde6b46ce5', 'az', 'code', 12, 'Nümunə 3: while True + break şablonu', '{"language":"python","filename":"while_true_break.py","code":"cem = 0\nwhile True:\n    s = input(\"Ədəd (çıxış üçün stop): \")\n    if s == \"stop\":\n        break\n    cem = cem + int(s)\nprint(f\"Cəm: {cem}\")","expected_output":"Ədəd (çıxış üçün stop): 4\nƏdəd (çıxış üçün stop): 6\nƏdəd (çıxış üçün stop): stop\nCəm: 10","verify_stdin":"4\n6\nstop"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('e8466bb4-2c06-4905-8c8e-f63a8fc27378', 'cf17e462-4c6c-4830-89ed-e6cde6b46ce5', 'az', 'explanation', 13, 'Sətir-sətir izah və İcra addımları', '{"text":"`input()` yalnız bir yerdə yazılır və `\"stop\"` gələn kimi `int(s)` sətrinə çatmadan dövrdən çıxılır.","steps":[{"line":2,"note":"`while True:` dövrü başlayır."},{"line":3,"note":"1-ci təkrar: `s = \"4\"`. `\"stop\"` deyil, ona görə 6-cı sətirdə `int(\"4\")` cəmə əlavə olunur (`cem = 4`)."},{"line":4,"note":"2-ci təkrar: `s = \"6\"`, `cem = 10`. 3-cü təkrar: `s = \"stop\"` → `if` şərti doğrudur."},{"line":5,"note":"`break` dərhal dövrdən çıxır; 6-cı sətirdə `int(\"stop\")` heç vaxt çağırılmır (çağırılsaydı `ValueError` verərdi)."}]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('fbe2434e-5f3c-424f-8e71-ab3570dc42ae', 'cf17e462-4c6c-4830-89ed-e6cde6b46ce5', 'az', 'warning', 14, 'Xəta 1: break və ya continue-nu dövrdən kənarda yazmaq', '{"text":"Bu əmrlər yalnız dövrün içində mənalıdır.","common_mistake":"x = 5\nif x == 5:\n    break","why_it_happens":"Python `break` görəndə hansı dövrdən çıxacağını axtarır. Əgər `if` heç bir `for` və ya `while` dövrünün içində deyilsə, `SyntaxError: ''break'' outside loop` xətası verir.","corrected_code":"for x in range(10):\n    if x == 5:\n        break\n    print(x)","expected_error":"SyntaxError"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('f9606955-4d72-4aa8-8983-ddb9e1e01858', 'cf17e462-4c6c-4830-89ed-e6cde6b46ce5', 'az', 'warning', 15, 'Xəta 2: while içində continue-dan əvvəl sayğacı artırmamaq', '{"text":"`continue` özündən aşağıdakı sətirləri atladığı üçün sayğac artmır və sonsuz dövr yaranır (aşağıda donmamaq üçün qoruyucu limit qoyulub).","common_mistake":"i = 0\naddim = 0\nwhile i < 4 and addim < 6:\n    addim = addim + 1\n    if i == 2:\n        continue\n    print(i)\n    i = i + 1","why_it_happens":"`i = 2` olduqda `continue` işləyir və `i = i + 1` sətrini atlayır. Növbəti təkrarda `i` yenə 2 qalır və eyni şey sonsuz təkrarlanır. Həll: sayğacı `continue`-dan əvvəl artırmaq və ya `for` işlətmək.","corrected_code":"i = 0\nwhile i < 4:\n    i = i + 1\n    if i == 2:\n        continue\n    print(i)"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('6ee4be58-88fb-40a7-887a-ea2f5780eddb', 'cf17e462-4c6c-4830-89ed-e6cde6b46ce5', 'az', 'warning', 16, 'Xəta 3: break-dən əvvəl deyil, sonra yoxlamaq', '{"text":"Gözətçi dəyəri (məsələn -1) əvvəl cəmə əlavə edib, sonra `break` etmək.","common_mistake":"cem = 0\nwhile True:\n    x = int(input())\n    cem = cem + x\n    if x == -1:\n        break\nprint(cem)","why_it_happens":"`cem = cem + x` sətri `if x == -1: break` yoxlamasından əvvəl yazılıb. Nəticədə dayanma siqnalı olan `-1` də cəmə qarışır (15 əvəzinə 14 çıxır).","corrected_code":"cem = 0\nwhile True:\n    x = int(input())\n    if x == -1:\n        break\n    cem = cem + x\nprint(cem)","verify_stdin":"5\n10\n-1"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('b9b235e1-3463-4c62-820d-bf774d1db0cf', 'cf17e462-4c6c-4830-89ed-e6cde6b46ce5', 'az', 'exercise', 17, 'Praktik Tapşırıq: 3-ə bölünənləri ötür', '{"display_mode":"inline"}'::jsonb, '75c1a21c-c16b-4342-8be8-395e2440ec17', NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('c9d51f87-3ac9-471b-83b9-bc67da704562', 'cf17e462-4c6c-4830-89ed-e6cde6b46ce5', 'az', 'explanation', 18, 'Həll və izah: 3-ə bölünənləri ötür', '{"text":"Əvvəlcə tapşırığı özün həll etməyə çalış. Ancaq ilişəndə və ya yoxlamaq istəyəndə aşağıdakı həllə bax.","language":"python","reveal_title":"Həlli və izahı göstər","reveal_code":"n = int(input())\nfor i in range(1, n + 1):\n    if i % 3 == 0:\n        continue\n    print(i)","reveal_explanation":"`i % 3 == 0` olduqda `continue` işləyir və `print(i)` sətrini atlayıb növbəti `i`-yə keçir. N = 5 üçün 3 ötürülür, 1, 2, 4, 5 çap olunur.","verify_stdin":"5"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('baaa8f86-2690-47ac-8d68-03350cd31e0d', 'cf17e462-4c6c-4830-89ed-e6cde6b46ce5', 'az', 'exercise', 19, 'Praktik Tapşırıq: İlk mənfi ədəddə dayan', '{"display_mode":"inline"}'::jsonb, 'a2f3e4a6-47de-4708-8b83-1dcbbe8572e8', NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('a2b4fccf-7f33-4027-8e57-67dd2b8c5699', 'cf17e462-4c6c-4830-89ed-e6cde6b46ce5', 'az', 'explanation', 20, 'Həll və izah: İlk mənfi ədəddə dayan', '{"text":"Əvvəlcə tapşırığı özün həll etməyə çalış. Ancaq ilişəndə və ya yoxlamaq istəyəndə aşağıdakı həllə bax.","language":"python","reveal_title":"Həlli və izahı göstər","reveal_code":"cem = 0\nwhile True:\n    x = int(input())\n    if x < 0:\n        break\n    cem = cem + x\nprint(cem)","reveal_explanation":"`while True:` daxilində əvvəl ədəd oxunur, dərhal `if x < 0: break` ilə yoxlanılır. Mənfi deyilsə `cem`-ə əlavə olunur. İlk ədəd mənfi olduqda `cem` 0 qalır.","verify_stdin":"4\n6\n-1"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('a2790307-966a-457a-89df-49a420e022d7', 'cf17e462-4c6c-4830-89ed-e6cde6b46ce5', 'az', 'exercise', 21, 'Praktik Tapşırıq: Sadə, yoxsa mürəkkəb ədəd?', '{"display_mode":"inline"}'::jsonb, '1d11d8f7-98c5-4952-816f-3c30e1e70ab1', NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('8f8a3497-7539-489a-845f-aa1c2bb6cf68', 'cf17e462-4c6c-4830-89ed-e6cde6b46ce5', 'az', 'explanation', 22, 'Həll və izah: Sadə, yoxsa mürəkkəb ədəd?', '{"text":"Əvvəlcə tapşırığı özün həll etməyə çalış. Ancaq ilişəndə və ya yoxlamaq istəyəndə aşağıdakı həllə bax.","language":"python","reveal_title":"Həlli və izahı göstər","reveal_code":"n = int(input())\nsade = True\nfor i in range(2, n):\n    if n % i == 0:\n        sade = False\n        break\nif sade:\n    print(\"Sadə\")\nelse:\n    print(\"Mürəkkəb\")","reveal_explanation":"`sade = True` bayraq (flag) dəyişənidir: əvvəlcə ədədi sadə fərz edirik. 2-dən `n - 1`-ə qədər hər hansı `i` ədədi `n`-i tam bölürsə (`n % i == 0`), deməli sadə deyil: `sade = False` qoyub `break` ilə çıxırıq. `n = 2` olduqda `range(2, 2)` boş olur, dövr heç işləmir və `sade` `True` qalır (`Sadə`).","verify_stdin":"7"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('fef844e0-0ebb-40ba-8883-84fed094a858', 'cf17e462-4c6c-4830-89ed-e6cde6b46ce5', 'az', 'explanation', 23, 'Çətinlik: 3 cəhdli PIN yoxlaması', '{"text":"Düzgün PIN `\"4321\"`-dir. İstifadəçiyə maksimum 3 cəhd ver (1-dən 3-ə qədər dövr). Hər cəhddə PIN oxu: əgər düzgündürsə `Giriş uğurludur` çap et və `break` ilə dövrü dayandır; səhvdirsə `Yanlış PIN` çap et. Əgər 3 cəhdin hamısı səhv olarsa, sonda əlavə olaraq `Kart bloklandı` çap olunsun. İpucu: girişin uğurlu olub-olmadığını yadda saxlamaq üçün `ugurlu = False` kimi bool dəyişəni işlət.","language":"python","reveal_title":"Əvvəlcə özün cəhd et — Nümunə həlli və izahı göstər","reveal_code":"ugurlu = False\nfor cehd in range(3):\n    pin = input()\n    if pin == \"4321\":\n        print(\"Giriş uğurludur\")\n        ugurlu = True\n        break\n    print(\"Yanlış PIN\")\nif not ugurlu:\n    print(\"Kart bloklandı\")","verify_stdin":"0000\n4321","reveal_explanation":"`ugurlu = False` bayrağı dövrdən əvvəl yaradılır. Dövr maksimum 3 dəfə işləyir. PIN düz olduqda `ugurlu = True` edilir və `break` ilə dövrdən çıxılır (`Yanlış PIN` çap olunmur). Dövrdən sonra `if not ugurlu:` yalnız 3 cəhdin heç birində düzgün PIN yazılmadıqda işləyir."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('693edc10-25b3-44ae-8c4a-afbd42a81a4e', 'cf17e462-4c6c-4830-89ed-e6cde6b46ce5', 'az', 'quiz', 24, 'Dərs 4.3 üzrə qısa test', '{"display_mode":"inline"}'::jsonb, NULL, '890e8621-1c20-4f37-8f38-f5eace7d14b4', true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('3c81f0ad-46ee-4eac-889e-344a4bfe6cc2', 'cf17e462-4c6c-4830-89ed-e6cde6b46ce5', 'az', 'summary', 25, 'Dərsin Xülasəsi', '{"key_takeaways":["`break` dövrü dərhal və tamamilə bitirir.","`continue` cari təkrarın qalan sətirlərini atlayıb növbəti təkrara keçir.","`while True:` + `if ...: break` istifadəçi daxiletməsi dövrlərini qısa və təmiz yazmağa kömək edir.","`while` içində `continue` işlədəndə sayğacın `continue`-dan əvvəl yeniləndiyinə əmin ol."],"completion_criteria":["`break` və `continue` fərqini kod üzərində izah edə bilirəm","`while True:` ilə gözətçi dəyərli dövr yaza bilirəm","Bayraq (`sade = True`) dəyişəni ilə axtarış dövrü qura bilirəm"],"next_step_hint":"İndiyə qədər hər məsələdə tək bir dövr var idi. Növbəti dərsdə bir dövrün içinə başqa bir dövr qoymağı — iç-içə dövrləri (cədvəllər, vurma cədvəli, fiqurlar) öyrənəcəyik."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('8fbceede-12ec-4ac5-846c-50300284bb29', 'e8b69278-0ea1-4876-8579-992a160c2331', 'az', 'paragraph', 1, 'Niyə bu mövzunu öyrənirik?', '{"text":"Saatın əqrəblərini düşün: saat əqrəbi 1 addım irəliləyənə qədər dəqiqə əqrəbi tam 60 addım dövr edir. Və ya sinif jurnalını düşün: hər sətir bir şagirddir, hər sütun isə bir fənn. Cədvəl, təqvim, oyun taxtası, vurma cədvəli kimi ikiölçülü (sətir və sütunlu) işlərdə bir dövrün içində başqa bir dövr işlədirik.","objectives":["Xarici (outer) və daxili (inner) dövrün işləmə qaydasını izah etmək","Xarici dövrün 1 addımında daxili dövrün tam başdan-sona işlədiyini izləmək","Ümumi təkrar sayını (`xarici_say * daxili_say`) hesablamaq","`print(..., end=\"\")` ilə yeni sətrə keçmədən eyni sətirdə çap etmək","İç-içə dövrlə ulduz/ədəd fiqurları və vurma cədvəli qurmaq","Daxili dövrdəki `break`-in yalnız daxili dövrü dayandırdığını bilmək"],"prerequisites":["Dərs 4.1: `for` dövrü və `range()`","Dərs 4.3: `break` və `continue`"]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('25d27d02-d1c6-4bd8-8e34-6fcd655963e4', 'e8b69278-0ea1-4876-8579-992a160c2331', 'az', 'heading', 2, NULL, '{"level":2,"text":"Dövrün içində dövr necə işləyir?"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('bbdf0473-5773-4884-8800-4fa9ff7cd91f', 'e8b69278-0ea1-4876-8579-992a160c2331', 'az', 'paragraph', 3, NULL, '{"text":"Bir dövrün bədəninin içində başqa bir dövr yazdıqda buna **iç-içə dövr (nested loop)** deyilir. Çöldəkinə **xarici dövr**, içəridəkinə **daxili dövr** deyirik.\n\nƏsas qayda çox sadədir: **xarici dövrün hər 1 təkrarında daxili dövr əvvəldən axıra qədər TAM işləyib bitir.**\n\nHəm də yeni bir `print()` imkanı öyrənirik: adətən hər `print()` sonda yeni sətrə keçir. Əgər mötərizənin sonunda `end=\"\"` və ya `end=\" \"` yazsaq (`print(\"*\", end=\"\")`), Python yeni sətrə keçmir — növbəti `print()` həmin sətrin davamına yazır. Sətri bitirib aşağı düşmək üçün isə daxili dövrdən sonra boş `print()` çağırırıq."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('0fec2461-4526-4854-8e38-ca2f426a6bf3', 'e8b69278-0ea1-4876-8579-992a160c2331', 'az', 'example', 4, 'Real həyat bənzətməsi: kitabın səhifələri və sətirləri', '{"scenario":"3 səhifəlik qısa hekayə oxuyursan, hər səhifədə 4 sətir var. Əvvəl 1-ci səhifəni açırsan (xarici dövr: səhifə = 1) və onun 1, 2, 3, 4-cü sətirlərini oxuyursan (daxili dövr tam bitdi). Sonra 2-ci səhifəyə keçirsən (xarici dövr: səhifə = 2) və yenə sətir 1, 2, 3, 4-ü oxuyursan. Cəmi 3 × 4 = 12 sətir oxumuş olursan.","language":"python","walkthrough":"Texniki olaraq daxili dövr adi bir bədən əmridir: xarici dövr növbəti addıma keçəndə daxili dövr sıfırdan yenidən başlayır və onun dövr dəyişəni yenə ilk dəyərini alır."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('96208db7-36ce-41ed-8c1f-ebc242a7ee34', 'e8b69278-0ea1-4876-8579-992a160c2331', 'az', 'heading', 5, NULL, '{"level":2,"text":"Texniki izah: dəyişənlər, end=\"\" və break"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('5ea6ae72-8fde-4429-8dc2-0e2cb05f8f09', 'e8b69278-0ea1-4876-8579-992a160c2331', 'az', 'paragraph', 6, NULL, '{"text":"1) Xarici və daxili dövr üçün **fərqli dəyişən adları** seçilməlidir (məsələn `setir` və `sutun`, və ya `i` və `j`). Eyni adı yazsanız, daxili dövr xarici dəyişənin dəyərini əzər.\n2) Xarici dövr $N$ dəfə, daxili dövr $M$ dəfə işləyirsə, daxili dövrün bədəni cəmi $N \\times M$ dəfə icra olunur.\n3) `print(x, end=\" \")` ifadəsində `end` adlı parametr çapdan sonra yeni sətir (`\\n`) əvəzinə boşluq qoyur. Daxili dövr bitəndən sonra xarici dövrün içində yazılan boş `print()` növbəti sətrə keçidi təmin edir.\n4) Daxili dövrün içində yazılan `break` **yalnız daxili dövrü** dayandırır; xarici dövr öz növbəti təkrarı ilə davam edir."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('82b9f78f-a665-4acc-829e-48855bb6e439', 'e8b69278-0ea1-4876-8579-992a160c2331', 'az', 'code', 7, 'İç-içə dövr və end="" sintaksisi', '{"language":"python","filename":"nested_sintaksis.py","code":"for setir in range(1, 3):\n    for sutun in range(1, 4):\n        print(f\"({setir},{sutun})\", end=\" \")\n    print()","expected_output":"(1,1) (1,2) (1,3) \n(2,1) (2,2) (2,3) "}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('957497d7-1570-4393-82f5-8fb9ebd9ef8b', 'e8b69278-0ea1-4876-8579-992a160c2331', 'az', 'code', 8, 'Nümunə 1: xarici və daxili dəyişənin addım-addım izi', '{"language":"python","filename":"iz_cedveli.py","code":"for i in range(1, 3):\n    for j in range(1, 4):\n        print(f\"i={i}, j={j}\")","expected_output":"i=1, j=1\ni=1, j=2\ni=1, j=3\ni=2, j=1\ni=2, j=2\ni=2, j=3"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('65a9d41f-a1f8-4af7-8d32-eedf3b62d85d', 'e8b69278-0ea1-4876-8579-992a160c2331', 'az', 'explanation', 9, 'Sətir-sətir izah və İcra addımları', '{"text":"Xarici dövr 2 dəfə (1..2), daxili dövr 3 dəfə (1..3) işləyir: cəmi 2 × 3 = 6 sətir çap olunur.","steps":[{"line":1,"note":"Xarici dövr başlayır: `i = 1`."},{"line":2,"note":"`i = 1` sabit qalarkən daxili dövr `j = 1, 2, 3` üçün tam işləyir: (1,1), (1,2), (1,3)."},{"line":1,"note":"Daxili dövr bitdi. Xarici dövr növbəti dəyərə keçir: `i = 2`."},{"line":2,"note":"Daxili dövr YENİDƏN `j = 1`-dən başlayır: (2,1), (2,2), (2,3)."}]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('92ed14fb-740b-465c-8877-fc92585b685c', 'e8b69278-0ea1-4876-8579-992a160c2331', 'az', 'code', 10, 'Nümunə 2: ulduzlardan düzbucaqlı və üçbucaq', '{"language":"python","filename":"ulduz_fiqurlari.py","code":"print(\"Düzbucaqlı 2x4:\")\nfor s in range(2):\n    for k in range(4):\n        print(\"*\", end=\"\")\n    print()\nprint(\"Üçbucaq:\")\nfor s in range(1, 4):\n    for k in range(s):\n        print(\"*\", end=\"\")\n    print()","expected_output":"Düzbucaqlı 2x4:\n****\n****\nÜçbucaq:\n*\n**\n***"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('2ef961a8-d943-41c9-840f-90a3c800bf0b', 'e8b69278-0ea1-4876-8579-992a160c2331', 'az', 'explanation', 11, 'Sətir-sətir izah və İcra addımları', '{"text":"Daxili dövr bir sətrin ulduzlarını yan-yana düzür (`end=\"\"`), xarici dövrdəki boş `print()` isə yeni sətrə keçir.","steps":[{"line":3,"note":"Düzbucaqlıda hər sətirdə daxili dövr sabit 4 dəfə işləyir → `****`."},{"line":5,"note":"Boş `print()` daxili dövrdən SONRA (4 boşluq girinti ilə) yazılıb, ona görə hər 4 ulduzdan sonra bir dəfə yeni sətrə keçir."},{"line":8,"note":"Üçbucaqda daxili dövr `range(s)` qədər işləyir: 1-ci sətirdə (`s=1`) 1 ulduz, 2-cidə (`s=2`) 2 ulduz, 3-cüdə (`s=3`) 3 ulduz."}]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('bcc2b3a5-91b8-4691-87ac-e7fdba622ef2', 'e8b69278-0ea1-4876-8579-992a160c2331', 'az', 'code', 12, 'Nümunə 3: kiçik vurma cədvəli və daxili break', '{"language":"python","filename":"vurma_ve_break.py","code":"for a in range(1, 4):\n    for b in range(1, 4):\n        if a * b > 4:\n            break\n        print(f\"{a}x{b}={a*b}\", end=\" \")\n    print()","expected_output":"1x1=1 1x2=2 1x3=3 \n2x1=2 2x2=4 \n3x1=3 "}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('44c48199-73f0-4aa3-8897-9f7059cb90f0', 'e8b69278-0ea1-4876-8579-992a160c2331', 'az', 'explanation', 13, 'Sətir-sətir izah və İcra addımları', '{"text":"Hasil 4-ü keçən kimi daxili dövrü `break` ilə kəsirik. Göründüyü kimi xarici dövr dayanmır, növbəti `a` ilə davam edir.","steps":[{"line":1,"note":"`a = 1`: hasillər 1, 2, 3 — heç biri 4-dən böyük deyil, hamısı çap olunur."},{"line":3,"note":"`a = 2`: `b = 1` (2), `b = 2` (4) çap olunur. `b = 3` olduqda `2 * 3 = 6 > 4` → `break` yalnız daxili dövrü bitirir."},{"line":6,"note":"Boş `print()` yeni sətrə keçir və xarici dövr `a = 3` ilə davam edir (`3x1=3`, sonra `3x2=6 > 4` → `break`)."}]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('1a4b226f-985d-4268-8df3-d28592d3f2fb', 'e8b69278-0ea1-4876-8579-992a160c2331', 'az', 'warning', 14, 'Xəta 1: hər iki dövrdə eyni dəyişən adını işlətmək', '{"text":"Xarici və daxili dövrdə eyni `i` adını yazdıqda daxili dövr xarici `i`-ni dəyişdirir və qarışıq nəticə alınır.","common_mistake":"for i in range(1, 3):\n    for i in range(1, 4):\n        print(i, end=\" \")\n    print(\"-> sətir:\", i)","why_it_happens":"Daxili dövr bitəndə `i` artıq 3 olub. Ona görə 4-cü sətirdə xarici sətrin nömrəsi (1 və 2) əvəzinə hər dəfə 3 çap olunur.","corrected_code":"for i in range(1, 3):\n    for j in range(1, 4):\n        print(j, end=\" \")\n    print(\"-> sətir:\", i)"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('cedbeab8-593c-4746-8124-f9b4abd0786e', 'e8b69278-0ea1-4876-8579-992a160c2331', 'az', 'warning', 15, 'Xəta 2: boş print()-i daxili dövrün içinə salmaq', '{"text":"Sətrin sonunda yeni sətrə keçmək üçün yazılan `print()` səhvən 8 boşluqla (daxili dövrün içində) yazılıb.","common_mistake":"for s in range(2):\n    for k in range(3):\n        print(\"*\", end=\"\")\n        print()","why_it_happens":"Boş `print()` daxili dövrün içində olduğu üçün hər ulduzdan dərhal sonra yeni sətrə keçir və 2×3 düzbucaqlı əvəzinə alt-alta 6 tək ulduz çıxır.","corrected_code":"for s in range(2):\n    for k in range(3):\n        print(\"*\", end=\"\")\n    print()"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('8cd5ab7c-3f50-4c2f-89ed-473f3d950ae5', 'e8b69278-0ea1-4876-8579-992a160c2331', 'az', 'exercise', 16, 'Praktik Tapşırıq: Ulduz kvadratı', '{"display_mode":"inline"}'::jsonb, '0826d1cf-b3a8-4a68-8fb7-ffeb04c3f188', NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('e94385d1-89e6-4633-8e4e-afd8466e23ec', 'e8b69278-0ea1-4876-8579-992a160c2331', 'az', 'explanation', 17, 'Həll və izah: Ulduz kvadratı', '{"text":"Əvvəlcə tapşırığı özün həll etməyə çalış. Ancaq ilişəndə və ya yoxlamaq istəyəndə aşağıdakı həllə bax.","language":"python","reveal_title":"Həlli və izahı göstər","reveal_code":"n = int(input())\nfor s in range(n):\n    for k in range(n):\n        print(\"*\", end=\"\")\n    print()","reveal_explanation":"Xarici dövr `n` sətir yaradır. Hər sətirdə daxili dövr `n` dəfə `print(\"*\", end=\"\")` ilə ulduzları yan-yana düzür, sonra xarici dövrdəki boş `print()` yeni sətrə keçir.","verify_stdin":"3"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('15ed5da5-3a0a-4dfd-851e-6b8ab71f8e91', 'e8b69278-0ea1-4876-8579-992a160c2331', 'az', 'exercise', 18, 'Praktik Tapşırıq: Ədəd pilləkəni', '{"display_mode":"inline"}'::jsonb, 'c1017151-d12e-4956-84ee-a9baa4a834be', NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('4657696c-088f-466b-845f-0b2f4640209c', 'e8b69278-0ea1-4876-8579-992a160c2331', 'az', 'explanation', 19, 'Həll və izah: Ədəd pilləkəni', '{"text":"Əvvəlcə tapşırığı özün həll etməyə çalış. Ancaq ilişəndə və ya yoxlamaq istəyəndə aşağıdakı həllə bax.","language":"python","reveal_title":"Həlli və izahı göstər","reveal_code":"n = int(input())\nfor s in range(1, n + 1):\n    for k in range(1, s + 1):\n        print(k, end=\"\")\n    print()","reveal_explanation":"`s` sətrin nömrəsidir (1-dən `n`-ə qədər). Hər `s`-ci sətirdə daxili dövr `range(1, s + 1)` ilə 1-dən `s`-ə qədər ədədləri `end=\"\"` ilə yan-yana çap edir, sonra `print()` yeni sətrə keçir.","verify_stdin":"3"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('9dea466a-d24b-40f5-87ff-3a2ba2c43dfe', 'e8b69278-0ea1-4876-8579-992a160c2331', 'az', 'exercise', 20, 'Praktik Tapşırıq: Cəmi hədəfə bərabər olan cütlüklər', '{"display_mode":"inline"}'::jsonb, 'c53ba1f1-0a79-4b1f-8a32-a5916903cd80', NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('0f848517-743e-4760-855f-a187f120942e', 'e8b69278-0ea1-4876-8579-992a160c2331', 'az', 'explanation', 21, 'Həll və izah: Cəmi hədəfə bərabər olan cütlüklər', '{"text":"Əvvəlcə tapşırığı özün həll etməyə çalış. Ancaq ilişəndə və ya yoxlamaq istəyəndə aşağıdakı həllə bax.","language":"python","reveal_title":"Həlli və izahı göstər","reveal_code":"n = int(input())\nhedef = int(input())\nfor a in range(1, n + 1):\n    for b in range(1, n + 1):\n        if a + b == hedef:\n            print(a, b)","reveal_explanation":"Xarici dövr `a`-nı 1..n, daxili dövr `b`-ni 1..n aralığında dəyişir. Bütün $n \\times n$ cütlük yoxlanılır və yalnız `a + b == hedef` şərtini ödəyənlər çap olunur.","verify_stdin":"3\n4"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('553efacd-9cba-4920-8c8e-fa88e8408324', 'e8b69278-0ea1-4876-8579-992a160c2331', 'az', 'explanation', 22, 'Çətinlik: 1-dən N-ə qədər bütün sadə ədədlər', '{"text":"İstifadəçi N ədədi daxil edir (N ≥ 2). 2-dən N-ə qədər (N daxil) olan bütün SADƏ ədədləri ayrı sətirlərdə çap et. İpucu: Dərs 4.3-də tək bir ədədin sadə olub-olmadığını yoxlamağı öyrəndin. İndi həmin yoxlamanı xarici `for eded in range(2, n + 1):` dövrünün içinə yerləşdir!","language":"python","reveal_title":"Əvvəlcə özün cəhd et — Nümunə həlli və izahı göstər","reveal_code":"n = int(input())\nfor eded in range(2, n + 1):\n    sade = True\n    for bolen in range(2, eded):\n        if eded % bolen == 0:\n            sade = False\n            break\n    if sade:\n        print(eded)","verify_stdin":"10","reveal_explanation":"Xarici dövr 2-dən `n`-ə qədər hər `eded`-i götürür. Vacib nöqtə: `sade = True` xarici dövrün İÇİNDƏ (daxili dövrdən əvvəl) sıfırlanmalıdır ki, hər yeni ədəd üçün yenidən `True` ilə başlasın. Daxili dövr `2..eded-1` aralığında bölən taparsa `sade = False` qoyub `break` ilə yalnız daxili dövrdən çıxır."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('b5bc1084-9278-474c-89ac-56c4b99fd2bb', 'e8b69278-0ea1-4876-8579-992a160c2331', 'az', 'quiz', 23, 'Dərs 4.4 üzrə qısa test', '{"display_mode":"inline"}'::jsonb, NULL, 'ed5e09f1-2a65-4e43-8900-e3ca65d4770e', true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('017beaba-2814-485f-87d4-67370d3c1763', 'e8b69278-0ea1-4876-8579-992a160c2331', 'az', 'summary', 24, 'Dərsin Xülasəsi', '{"key_takeaways":["Xarici dövrün hər 1 addımında daxili dövr tam başdan-sona işləyir.","Ümumi daxili təkrar sayı xarici və daxili təkrar saylarının hasilinə bərabərdir.","`print(x, end=\"\")` eyni sətirdə davam etməyə, boş `print()` isə yeni sətrə keçməyə imkan verir.","Xarici və daxili dövr dəyişənlərinə həmişə fərqli adlar ver."],"completion_criteria":["İç-içə dövrün çıxışını kağız üzərində addım-addım yaza bilirəm","`end=\"\"` və boş `print()` ilə sətir/sütun fiqurları qura bilirəm","Xarici dövrün içində akkumulyator/bayraq dəyişənini düzgün yerdə sıfırlaya bilirəm"],"next_step_hint":"İndi Modul 4-ün bütün alətlərini (`for`, `while`, `break`, sayğaclar və şərtlər) birləşdirib tam interaktiv \"Gizli ədədi tap\" oyununu quracağıq."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('0e0986b5-ca5d-44b2-8734-a4a0b7421435', '8e76da91-e4d2-45ae-8563-79d7eb3c695a', 'az', 'paragraph', 1, 'Niyə bu mövzunu öyrənirik?', '{"text":"Ayrı-ayrı mövzuları bilmək kifayət deyil — əsl proqramçı olmaq üçün onları birləşdirib sıfırdan işlək proqram qurmağı bacarmalısan. Bu layihədə dövrləri, şərtləri, sayğacı və istifadəçi ilə dialoqu birləşdirib klassik \"Gizli ədədi tap\" oyununu yazacaqsan.","objectives":["Oyunun tələblərini kiçik, ardıcıl addımlara bölmək","`while` dövrü ilə istifadəçi düzgün təxmin edənə qədər təkrar soruşmaq","Hər cəhddə sayğacı artırmaq və `Çox kiçik` / `Çox böyük` ipucu vermək","Düzgün təxmində `Tapdın! Cəhd sayı: <say>` çap edib dövrü dayandırmaq","Layihəni cəhd limiti (maksimum 5 cəhd) ilə genişləndirmək"],"prerequisites":["Dərs 2.3 və 3.3: `if / elif / else` şərtləri","Dərs 4.2: `while` dövrü və sayğac","Dərs 4.3: `while True:` və `break`"]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('4210a5ab-850d-4726-8cbe-c7f619f1597d', '8e76da91-e4d2-45ae-8563-79d7eb3c695a', 'az', 'heading', 2, NULL, '{"level":2,"text":"Layihənin məsələsi və qaydaları"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('391aaed8-0ce6-40e5-88d6-5b40a1d866d9', '8e76da91-e4d2-45ae-8563-79d7eb3c695a', 'az', 'paragraph', 3, NULL, '{"text":"**Məsələ:** Proqramda gizli ədəd saxlanılır: `gizli = 42`. Oyunçu hər sətirdə bir tam ədəd (təxmin) daxil edir. Proqram hər təxmini yoxlayır:\n- təxmin gizli ədəddən kiçikdirsə → `Çox kiçik` çap edir;\n- təxmin gizli ədəddən böyükdürsə → `Çox böyük` çap edir;\n- təxmin gizli ədədə bərabərdirsə → `Tapdın! Cəhd sayı: <cehd>` çap edir və oyun dayanır.\n\nHər daxil edilən təxmin (uğurlu olan da daxil) 1 cəhd sayılır."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('d42c1da3-e8bd-41d5-89a3-b845e5166854', '8e76da91-e4d2-45ae-8563-79d7eb3c695a', 'az', 'example', 4, 'Analogiya: "İsti, yoxsa soyuq?" oyunu', '{"scenario":"Dostun otaqda bir əşya gizlədib. Sən hər dəfə bir yer göstərirsən (bir təkrar), dostun isə \"daha yuxarı bax\" və ya \"daha aşağı bax\" deyir. Tapanda \"Tapdın, 4-cü cəhddə!\" deyir və oyun bitir.","language":"python","walkthrough":"Proqramda dostunun rolunu `while` dövrünün içindəki `if / elif / else` bloku oynayır, neçənci cəhd olduğunu isə `cehd = cehd + 1` sayğacı yadda saxlayır."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('5c83b033-2b51-4785-87f2-b9f2f443e0a4', '8e76da91-e4d2-45ae-8563-79d7eb3c695a', 'az', 'heading', 5, NULL, '{"level":2,"text":"Məsələni addımlara bölək (təklif olunan yanaşma)"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('e854258c-00ac-4f23-8814-4196c0b58ccd', '8e76da91-e4d2-45ae-8563-79d7eb3c695a', 'az', 'paragraph', 6, NULL, '{"text":"**Lazım olan anlayışlar:** dəyişənlər (`gizli`, `cehd`, `texmin`), `int(input())`, `while True:`, `if / elif / else`, `break`, f-string.\n\n**Addım-addım plan:**\n1. Dövrdən əvvəl `gizli = 42` və `cehd = 0` yarat.\n2. `while True:` dövrünü başlat (çünki oyunçunun neçə cəhddə tapacağını əvvəlcədən bilmirik).\n3. Dövrün içində `texmin = int(input())` ilə növbəti təxmini oxu və dərhal `cehd = cehd + 1` et.\n4. `if texmin < gizli:` → `print(\"Çox kiçik\")`.\n5. `elif texmin > gizli:` → `print(\"Çox böyük\")`.\n6. `else:` → `print(f\"Tapdın! Cəhd sayı: {cehd}\")` və `break` ilə dövrdən çıx."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('dfb09339-64d5-4492-8eb8-79465889c741', '8e76da91-e4d2-45ae-8563-79d7eb3c695a', 'az', 'code', 7, 'Oyunun skelet quruluşu', '{"language":"python","filename":"oyun_skelet.py","code":"gizli = 42\ncehd = 0\n# nümunə: tək bir təxminin yoxlanması\ntexmin = 30\ncehd = cehd + 1\nif texmin < gizli:\n    print(\"Çox kiçik\")","expected_output":"Çox kiçik"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('81dc360b-9951-4fca-8497-75264599f3e4', '8e76da91-e4d2-45ae-8563-79d7eb3c695a', 'az', 'code', 8, 'Nümunə 1: 3 cəhddə tapılan oyun izi', '{"language":"python","filename":"oyun_numune.py","code":"gizli = 42\ncehd = 0\nwhile True:\n    texmin = int(input())\n    cehd = cehd + 1\n    if texmin < gizli:\n        print(\"Çox kiçik\")\n    elif texmin > gizli:\n        print(\"Çox böyük\")\n    else:\n        print(f\"Tapdın! Cəhd sayı: {cehd}\")\n        break","expected_output":"20\nÇox kiçik\n50\nÇox böyük\n42\nTapdın! Cəhd sayı: 3","verify_stdin":"20\n50\n42"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('433d9c57-3127-4ce8-8e07-65f51adc4048', '8e76da91-e4d2-45ae-8563-79d7eb3c695a', 'az', 'explanation', 9, 'Sətir-sətir izah və İcra addımları', '{"text":"Oyunçu ardıcıl olaraq 20, 50 və 42 daxil edir. Hər təkrarda dəyişənləri izləyək.","steps":[{"line":4,"note":"1-ci təkrar: `texmin = 20`, `cehd = 1`. `20 < 42` doğrudur → `Çox kiçik`."},{"line":8,"note":"2-ci təkrar: `texmin = 50`, `cehd = 2`. `50 > 42` doğrudur → `Çox böyük`."},{"line":10,"note":"3-cü təkrar: `texmin = 42`, `cehd = 3`. `else` bloku işləyir: `Tapdın! Cəhd sayı: 3` və `break` dövrü bitirir."}]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('d6b1f749-3a81-4e7c-8be1-8095198a40d8', '8e76da91-e4d2-45ae-8563-79d7eb3c695a', 'az', 'code', 10, 'Nümunə 2: cəhd limiti olan oyun (maksimum 3 cəhd)', '{"language":"python","filename":"oyun_limitli.py","code":"gizli = 42\ncehd = 0\ntapildi = False\nwhile cehd < 3:\n    texmin = int(input())\n    cehd = cehd + 1\n    if texmin == gizli:\n        print(f\"Tapdın! Cəhd sayı: {cehd}\")\n        tapildi = True\n        break\n    elif texmin < gizli:\n        print(\"Çox kiçik\")\n    else:\n        print(\"Çox böyük\")\nif not tapildi:\n    print(\"Uduzdun! Cəhdlər bitdi.\")","expected_output":"10\nÇox kiçik\n20\nÇox kiçik\n30\nÇox kiçik\nUduzdun! Cəhdlər bitdi.","verify_stdin":"10\n20\n30"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('f3ab4309-ab66-4ddc-8de1-640fb0ac68c7', '8e76da91-e4d2-45ae-8563-79d7eb3c695a', 'az', 'explanation', 11, 'Sətir-sətir izah və İcra addımları', '{"text":"`while cehd < 3:` şərti və `tapildi` bayrağı ilə həm tapanda erkən çıxırıq, həm də cəhdlər bitəndə uduzma mesajı veririk.","steps":[{"line":4,"note":"Dövr `cehd < 3` olduqca işləyir (0, 1, 2 → cəmi 3 cəhd)."},{"line":7,"note":"Heç bir cəhddə 42 yazılmadığı üçün `tapildi` `False` qalır."},{"line":15,"note":"Dövr bitəndən sonra `if not tapildi:` doğrudur və uduzma mesajı çap olunur."}]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('a9f30dce-25f6-4dc4-8298-513aecda2496', '8e76da91-e4d2-45ae-8563-79d7eb3c695a', 'az', 'warning', 12, 'Xəta 1: cehd = 0 sətrini dövrün içinə yazmaq', '{"text":"Sayğac hər təkrarda sıfırlanır və cəhd sayı həmişə 1 çıxır.","common_mistake":"gizli = 42\nwhile True:\n    cehd = 0\n    texmin = int(input())\n    cehd = cehd + 1\n    if texmin == gizli:\n        print(f\"Tapdın! Cəhd sayı: {cehd}\")\n        break","why_it_happens":"`cehd = 0` dövrün içində olduğu üçün hər yeni təxmində `cehd` yenidən 0 olur, sonra 1 artır. Nəticədə 3-cü cəhddə tapsaq belə `Cəhd sayı: 1` yazır.","corrected_code":"gizli = 42\ncehd = 0\nwhile True:\n    texmin = int(input())\n    cehd = cehd + 1\n    if texmin == gizli:\n        print(f\"Tapdın! Cəhd sayı: {cehd}\")\n        break","verify_stdin":"10\n20\n42"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('2707e9c5-2819-465f-85e5-da6cae934199', '8e76da91-e4d2-45ae-8563-79d7eb3c695a', 'az', 'warning', 13, 'Xəta 2: tapıldıqdan sonra break yazmamaq', '{"text":"Oyunçu düzgün ədədi tapır, amma dövr dayanmadığı üçün proqram yenidən `input()` gözləyir.","common_mistake":"gizli = 42\nfor i in range(2):\n    texmin = int(input())\n    if texmin == gizli:\n        print(\"Tapdın!\")","why_it_happens":"1-ci cəhddə 42 tapılsa da `break` olmadığı üçün dövr dayanmır və 2-ci dəfə də ədəd tələb edir (`while True:` olsaydı `EOFError` və ya sonsuz gözləmə baş verərdi).","corrected_code":"gizli = 42\nfor i in range(2):\n    texmin = int(input())\n    if texmin == gizli:\n        print(\"Tapdın!\")\n        break","verify_stdin":"42\n42"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('dbf3c8df-d372-4fb0-83c3-b8979ec4dc13', '8e76da91-e4d2-45ae-8563-79d7eb3c695a', 'az', 'exercise', 14, 'Praktik Tapşırıq: Layihə: Gizli ədədi tap (gizli = 42)', '{"display_mode":"inline"}'::jsonb, '1ad7854d-03f8-48ae-84f7-802e58c9194f', NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('1a29c77c-083d-4445-8c26-5ffcf3f0e88d', '8e76da91-e4d2-45ae-8563-79d7eb3c695a', 'az', 'explanation', 15, 'Həll və izah: Layihə: Gizli ədədi tap (gizli = 42)', '{"text":"Əvvəlcə tapşırığı özün həll etməyə çalış. Ancaq ilişəndə və ya yoxlamaq istəyəndə aşağıdakı həllə bax.","language":"python","reveal_title":"Həlli və izahı göstər","reveal_code":"gizli = 42\ncehd = 0\nwhile True:\n    texmin = int(input())\n    cehd = cehd + 1\n    if texmin < gizli:\n        print(\"Çox kiçik\")\n    elif texmin > gizli:\n        print(\"Çox böyük\")\n    else:\n        print(f\"Tapdın! Cəhd sayı: {cehd}\")\n        break","reveal_explanation":"`cehd = 0` dövrdən əvvəl yaradılır. Hər təxmində `cehd` 1 artırılır (uğurlu cəhd də sayılır). `if / elif / else` üç halı ayırır və `else` (yəni `texmin == gizli`) qolunda həm yekun mesaj çap olunur, həm də `break` ilə dövr dayandırılır.","verify_stdin":"42"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('0e3ec94a-a664-4c6e-8534-0ac5c206f3ee', '8e76da91-e4d2-45ae-8563-79d7eb3c695a', 'az', 'explanation', 16, 'Çətinlik: Maksimum 5 cəhd limiti əlavə et', '{"text":"Layihəni genişləndir: gizli ədəd yenə `42`-dir, amma oyunçunun maksimum 5 cəhdi var (`while cehd < 5:`). Əgər 5 cəhd ərzində tapsa `Tapdın! Cəhd sayı: <say>` çap edib dayanır. Əgər 5-ci cəhddə də tapa bilməsə, `Çox kiçik`/`Çox böyük` mesajından sonra sonda `Oyun bitdi! Gizli ədəd: 42` çap olunsun.","language":"python","reveal_title":"Əvvəlcə özün cəhd et — Nümunə həlli və izahı göstər","reveal_code":"gizli = 42\ncehd = 0\ntapildi = False\nwhile cehd < 5:\n    texmin = int(input())\n    cehd = cehd + 1\n    if texmin < gizli:\n        print(\"Çox kiçik\")\n    elif texmin > gizli:\n        print(\"Çox böyük\")\n    else:\n        print(f\"Tapdın! Cəhd sayı: {cehd}\")\n        tapildi = True\n        break\nif not tapildi:\n    print(f\"Oyun bitdi! Gizli ədəd: {gizli}\")","verify_stdin":"10\n20\n30\n40\n50","reveal_explanation":"`while cehd < 5:` dövrü ən çoxu 5 dəfə işləyir. Oyunçu tapdıqda `tapildi = True` edilir və `break` ilə dövrdən çıxılır. Əgər 5 cəhd bitibsə və `tapildi` hələ də `False`-dursa, dövrdən sonrakı `if not tapildi:` bloku uduzma mesajını çap edir."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('88b69223-8068-42cf-844a-eaf0764b86da', '8e76da91-e4d2-45ae-8563-79d7eb3c695a', 'az', 'quiz', 17, 'Dərs 4.5 Layihə testi', '{"display_mode":"inline"}'::jsonb, NULL, 'f7e2a600-6eec-440a-84b0-765f1de94c9c', true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('0e91c995-3f96-437d-83a8-250a02088ec4', '8e76da91-e4d2-45ae-8563-79d7eb3c695a', 'az', 'summary', 18, 'Dərsin Xülasəsi', '{"key_takeaways":["İnteraktiv oyun dövrü üçün `while True:` + `break` və ya `while cehd < limit:` şablonu idealdır.","Sayğac (`cehd = 0`) dövrdən əvvəl yaradılır, hər cəhddə `cehd = cehd + 1` ilə artırılır.","Bayraq dəyişəni (`tapildi = False`) dövrün `break` ilə, yoxsa limit bitdiyi üçün dayandığını ayırd etməyə kömək edir."],"completion_criteria":["Gizli ədəd oyununu sıfırdan özüm yaza bilirəm","Cəhd limitli versiyanı `tapildi` bayrağı ilə qura bilirəm","Modul 4-ün bütün dövr alətlərini (`for`, `while`, `range`, `break`, `continue`, iç-içə dövrlər) sərbəst tətbiq edirəm"],"next_step_hint":"Təbriklər, Modul 4 tamamlandı! İndiyə qədər hər dəyişəndə yalnız tək bir dəyər saxlayırdıq. Növbəti modulda (Modul 5) bir dəyişəndə onlarla məlumatı birlikdə saxlamağı — Siyahıları (list), Kortejləri (tuple), Çoxluqları (set) və Lüğətləri (dict) öyrənəcəyik."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('0ade9674-899f-45ac-8e42-45b936e626dc', 'bfcd68b3-39e2-48ab-8ea3-5301ca11b458', 'az', 'paragraph', 1, 'Niyə bu mövzunu öyrənirik?', '{"text":"İndiyə qədər 3 tələbənin adını saxlamaq üçün `ad1`, `ad2`, `ad3` adlı 3 ayrı dəyişən yaratmalı idik. Bəs sinifdə 30 və ya 3000 tələbə varsa? Minlərlə dəyişən yaratmaq mümkün deyil! Proqramlaşdırmada bir-biri ilə əlaqəli çoxlu dəyəri tək bir dəyişəndə ardıcıl saxlamaq üçün **siyahı (list)** istifadə olunur.","objectives":["Kvadrat mötərizə `[...]` ilə siyahı yaratmaq və `len()` ilə element sayını tapmaq","İndekslə (`siyahi[0]`, `siyahi[-1]`) elementə çatmaq və onu yerində dəyişmək (`siyahi[0] = yeni`)","Mətnin dəyişməz (`immutable`), siyahının isə dəyişəbilən (`mutable`) olduğunu fərqləndirmək","`append()` ilə sona element əlavə etmək, `pop()` ilə sondan (və ya indeksdən) silmək","`in` ilə elementin siyahıda olub-olmadığını yoxlamaq","`for x in siyahi:` ilə bütün elementləri gəzmək"],"prerequisites":["Dərs 3.1: indeks (`[0]`, `[-1]`) və `len()` anlayışı","Dərs 4.1: `for` dövrü və akkumulyator şablonu"]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('0bb9d14e-9cc1-4f9c-8e6a-2026ba5ec278', 'bfcd68b3-39e2-48ab-8ea3-5301ca11b458', 'az', 'heading', 2, NULL, '{"level":2,"text":"Siyahı (list) nədir?"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('4f192de8-f244-47d3-8b3e-71bfa7879a34', 'bfcd68b3-39e2-48ab-8ea3-5301ca11b458', 'az', 'paragraph', 3, NULL, '{"text":"**Siyahı (list)** — kvadrat mötərizə `[ ]` içində vergüllə ayrılmış dəyərlər ardıcıllığıdır. Məsələn: `meyveler = [\"alma\", \"armud\", \"nar\"]`.\n\nSiyahıdakı hər dəyərə **element** deyilir. Eynilə mətnlərdə olduğu kimi elementlər **0-dan başlayaraq** nömrələnir (`meyveler[0]` → `\"alma\"`).\n\nMətnlərdən ən böyük fərqi: siyahı **dəyişəbiləndir (mutable)**. Yəni siyahı yaratdıqdan sonra onun həm daxilindəki elementi dəyişə (`meyveler[1] = \"banan\"`), həm sonuna yeni element əlavə edə (`meyveler.append(\"üzüm\")`), həm də element silə (`meyveler.pop()`) bilərsən."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('6cace639-37be-4c53-8f94-237c3b4c5c90', 'bfcd68b3-39e2-48ab-8ea3-5301ca11b458', 'az', 'example', 4, 'Real həyat bənzətməsi: alış-veriş siyahısı', '{"scenario":"Marketə getməzdən əvvəl kağıza nömrələnmiş siyahı yazırsan: 0) Çörək, 1) Süd, 2) Yumurta. Yolda yadına düşür ki, pendir də lazımdır — siyahının sonuna əlavə edirsən (`append`). Süd əvəzinə qatıq almaq qərarına gəlirsən — 1-ci sətri pozub yerinə qatıq yazırsan (`siyahi[1] = \"Qatıq\"`).","language":"python","walkthrough":"Dərs 3.1-də mətni (`str`) dəyişməz adlandırmışdıq (`soz[0] = \"S\"` xəta verirdi). Siyahıda isə `siyahi[0] = \"Qatıq\"` tam qanunidir və yeni siyahı yaratmadan mövcud siyahının özünü yaddaşda dəyişdirir."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('33f04364-4333-42d8-8ad5-7540c5b1ac25', 'bfcd68b3-39e2-48ab-8ea3-5301ca11b458', 'az', 'heading', 5, NULL, '{"level":2,"text":"Texniki izah: indeks, dəyişəbilənlik, append() və pop()"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('c7067a88-b766-4a24-8d57-407ef676389e', 'bfcd68b3-39e2-48ab-8ea3-5301ca11b458', 'az', 'paragraph', 6, NULL, '{"text":"1) Boş siyahı `bos = []` kimi yaradılır. `len(siyahi)` elementlərin sayını qaytarır.\n2) `siyahi[i]` i-ci elementi oxuyur (`0 <= i < len(siyahi)`), `siyahi[-1]` sonuncu elementdir. Sərhəddən kənar indeks `IndexError` verir.\n3) `siyahi.append(x)` elementi siyahının **sonuna** əlavə edir. Vacib qayda: `append()` siyahını yerində dəyişir və geri `None` (heç nə) qaytarır; ona görə `siyahi = siyahi.append(x)` yazmaq SƏHVDİR!\n4) `siyahi.pop()` sonuncu elementi silir və silinən dəyəri qaytarır (`silinen = siyahi.pop()`). Mötərizədə indeks verilsə (`siyahi.pop(0)`), həmin indeksdəki elementi silir.\n5) `for element in siyahi:` dövrü elementləri soldan sağa bir-bir gəzir."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('60f47364-af80-48f2-8df6-85239bff78ab', 'bfcd68b3-39e2-48ab-8ea3-5301ca11b458', 'az', 'code', 7, 'Siyahının əsas əməliyyatları', '{"language":"python","filename":"list_sintaksis.py","code":"bal = [70, 85, 90]\nbal[0] = 75\nbal.append(100)\nson = bal.pop()\nprint(bal)\nprint(\"Silinən:\", son, \"Uzunluq:\", len(bal))","expected_output":"[75, 85, 90]\nSilinən: 100 Uzunluq: 3"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('ac3dbba2-dae1-4cf3-8322-03fd9e44b9c0', 'bfcd68b3-39e2-48ab-8ea3-5301ca11b458', 'az', 'code', 8, 'Nümunə 1: yaratmaq, indeks və yerində dəyişmək', '{"language":"python","filename":"list_indeks.py","code":"seherler = [\"Bakı\", \"Gəncə\", \"Şəki\"]\nprint(seherler[0])\nprint(seherler[-1])\nseherler[1] = \"Sumqayıt\"\nprint(seherler)\nprint(\"Bakı\" in seherler)","expected_output":"Bakı\nŞəki\n[''Bakı'', ''Sumqayıt'', ''Şəki'']\nTrue"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('7fac35b2-e312-4cc0-808c-7f8b5af7e25c', 'bfcd68b3-39e2-48ab-8ea3-5301ca11b458', 'az', 'explanation', 9, 'Sətir-sətir izah və İcra addımları', '{"text":"Siyahının 0-cı, sonuncu elementinə baxırıq və 1-ci indeksdəki `\"Gəncə\"` dəyərini `\"Sumqayıt\"` ilə əvəz edirik.","steps":[{"line":1,"note":"3 elementli siyahı yaradılır: indekslər 0, 1, 2."},{"line":2,"note":"`seherler[0]` → `\"Bakı\"`."},{"line":3,"note":"`seherler[-1]` → sonuncu element `\"Şəki\"`."},{"line":4,"note":"1-ci indeksdəki `\"Gəncə\"` yerindəcə `\"Sumqayıt\"` ilə əvəz olunur."},{"line":6,"note":"`\"Bakı\" in seherler` siyahıda `\"Bakı\"` olduğu üçün `True` verir."}]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('af717fbf-9656-4b7a-84e9-fb00bdb5148f', 'bfcd68b3-39e2-48ab-8ea3-5301ca11b458', 'az', 'code', 10, 'Nümunə 2: boş siyahıya dövrlə element yığmaq (append)', '{"language":"python","filename":"list_append.py","code":"kvadratlar = []\nfor i in range(1, 5):\n    kvadratlar.append(i * i)\nprint(kvadratlar)","expected_output":"[1, 4, 9, 16]"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('8457ca64-0dc9-4bdc-83ca-8201c354317f', 'bfcd68b3-39e2-48ab-8ea3-5301ca11b458', 'az', 'explanation', 11, 'Sətir-sətir izah və İcra addımları', '{"text":"Çox geniş yayılan şablon: əvvəl boş siyahı `[]` yaradılır, sonra dövrün içində `append()` ilə doldurulur.","steps":[{"line":1,"note":"`kvadratlar` boş siyahı kimi başlayır: `[]`."},{"line":2,"note":"`i` ardıcıl olaraq 1, 2, 3, 4 dəyərlərini alır."},{"line":3,"note":"Hər təkrarda `i * i` siyahının sonuna əlavə olunur: `[1]` → `[1, 4]` → `[1, 4, 9]` → `[1, 4, 9, 16]`."}]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('956695b4-5a70-41e7-8c06-9776dc8446b9', 'bfcd68b3-39e2-48ab-8ea3-5301ca11b458', 'az', 'code', 12, 'Nümunə 3: for dövrü ilə siyahının cəmi və filtrasiyası', '{"language":"python","filename":"list_dovr.py","code":"qiymetler = [12, 5, 20, 8, 15]\ncem = 0\nbahali_say = 0\nfor q in qiymetler:\n    cem = cem + q\n    if q >= 12:\n        bahali_say = bahali_say + 1\nprint(f\"Cəm: {cem}, 12+-olanlar: {bahali_say}\")","expected_output":"Cəm: 60, 12+-olanlar: 3"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('2d83f2ef-139b-4d36-8c03-eb69a031c5d2', 'bfcd68b3-39e2-48ab-8ea3-5301ca11b458', 'az', 'explanation', 13, 'Sətir-sətir izah və İcra addımları', '{"text":"`for q in qiymetler:` siyahıdakı hər ədədi növbə ilə `q` dəyişəninə verir.","steps":[{"line":4,"note":"`q` ardıcıl olaraq 12, 5, 20, 8, 15 olur."},{"line":5,"note":"Hər `q` `cem`-ə toplanır: 12 → 17 → 37 → 45 → 60."},{"line":6,"note":"`q >= 12` şərti 12, 20 və 15 üçün doğrudur (`bahali_say = 3`)."}]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('a20509bf-49f1-45cd-8ad1-f31795971631', 'bfcd68b3-39e2-48ab-8ea3-5301ca11b458', 'az', 'warning', 14, 'Xəta 1: siyahi = siyahi.append(...) yazmaq', '{"text":"Mətn metodlarından fərqli olaraq `append()` yeni siyahı qaytarmır — mövcud siyahını dəyişir və `None` qaytarır.","common_mistake":"a = [1, 2]\na = a.append(3)\nprint(a)","why_it_happens":"`a.append(3)` siyahıya 3 əlavə edir və geri `None` qaytarır. `a = ...` yazdıqda `a` dəyişəninə həmin `None` yazılır və siyahımız itir! Sadəcə `a.append(3)` yazmaq lazımdır.","corrected_code":"a = [1, 2]\na.append(3)\nprint(a)"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('4bb76f02-2bec-4a95-8dff-cc5f4475aaa5', 'bfcd68b3-39e2-48ab-8ea3-5301ca11b458', 'az', 'warning', 15, 'Xəta 2: mövcud olmayan indeksə müraciət (IndexError)', '{"text":"3 elementli siyahıda 3-cü indeksə müraciət etmək.","common_mistake":"x = [10, 20, 30]\nprint(x[3])","why_it_happens":"3 elementli siyahının indeksləri 0, 1 və 2-dir. `x[3]` mövcud deyil. Həmçinin boş siyahıda yeni element əlavə etmək üçün `bos[0] = 5` yox, `bos.append(5)` yazılır.","corrected_code":"x = [10, 20, 30]\nprint(x[2])\nprint(x[-1])","expected_error":"IndexError"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('c9c5e593-d308-4a4d-893d-ae05fad170b5', 'bfcd68b3-39e2-48ab-8ea3-5301ca11b458', 'az', 'exercise', 16, 'Praktik Tapşırıq: Birinci və sonuncu elementin cəmi', '{"display_mode":"inline"}'::jsonb, '90def516-3471-44a9-8b0b-98b82e5ebb58', NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('1b3edb85-9e4d-43aa-884a-08f1112e08ca', 'bfcd68b3-39e2-48ab-8ea3-5301ca11b458', 'az', 'explanation', 17, 'Həll və izah: Birinci və sonuncu elementin cəmi', '{"text":"Əvvəlcə tapşırığı özün həll etməyə çalış. Ancaq ilişəndə və ya yoxlamaq istəyəndə aşağıdakı həllə bax.","language":"python","reveal_title":"Həlli və izahı göstər","reveal_code":"n = int(input())\nededler = []\nfor i in range(n):\n    ededler.append(int(input()))\nprint(ededler[0] + ededler[-1])","reveal_explanation":"Boş `ededler = []` siyahısı yaradılır, `range(n)` dövründə hər oxunan ədəd `append()` ilə əlavə edilir. Sonda `ededler[0]` (birinci) və `ededler[-1]` (sonuncu) toplanır. `n = 1` olduqda həm birinci, həm sonuncu eyni elementdir.","verify_stdin":"3\n10\n20\n30"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('d4b8ff53-eb2b-4b22-8180-10dd5278c1c7', 'bfcd68b3-39e2-48ab-8ea3-5301ca11b458', 'az', 'exercise', 18, 'Praktik Tapşırıq: Yalnız müsbət ədədlər siyahısı', '{"display_mode":"inline"}'::jsonb, '22df5c08-a96d-4647-8262-a64581208b2b', NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('5cafc806-025c-4bbe-88d6-0571d6a0ea92', 'bfcd68b3-39e2-48ab-8ea3-5301ca11b458', 'az', 'explanation', 19, 'Həll və izah: Yalnız müsbət ədədlər siyahısı', '{"text":"Əvvəlcə tapşırığı özün həll etməyə çalış. Ancaq ilişəndə və ya yoxlamaq istəyəndə aşağıdakı həllə bax.","language":"python","reveal_title":"Həlli və izahı göstər","reveal_code":"n = int(input())\nmusbetler = []\nfor i in range(n):\n    x = int(input())\n    if x > 0:\n        musbetler.append(x)\nprint(musbetler)","reveal_explanation":"Hər oxunan `x` üçün `if x > 0:` yoxlanılır; doğru olduqda `musbetler.append(x)` çağırılır. Heç bir müsbət ədəd yoxdursa boş siyahı `[]` çap olunur.","verify_stdin":"4\n5\n-2\n0\n9"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('4027ef89-97dd-440c-856a-2df29584d66d', 'bfcd68b3-39e2-48ab-8ea3-5301ca11b458', 'az', 'exercise', 20, 'Praktik Tapşırıq: Ortalamadan böyük olanların sayı', '{"display_mode":"inline"}'::jsonb, '39ac24ec-7e54-4535-8a92-06533e71e479', NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('d7c90fdc-d9af-49b2-80e4-47427e9c75bf', 'bfcd68b3-39e2-48ab-8ea3-5301ca11b458', 'az', 'explanation', 21, 'Həll və izah: Ortalamadan böyük olanların sayı', '{"text":"Əvvəlcə tapşırığı özün həll etməyə çalış. Ancaq ilişəndə və ya yoxlamaq istəyəndə aşağıdakı həllə bax.","language":"python","reveal_title":"Həlli və izahı göstər","reveal_code":"n = int(input())\nededler = []\ncem = 0\nfor i in range(n):\n    x = int(input())\n    ededler.append(x)\n    cem = cem + x\norta = cem / n\nsay = 0\nfor x in ededler:\n    if x > orta:\n        say = say + 1\nprint(say)","reveal_explanation":"Bu məsələ siyahının niyə lazım olduğunu əla göstərir: bütün ədədləri oxuyub qurtarmadan ortalamanı bilmək olmur. Siyahı ədədləri yadda saxlayır ki, ortalamanı tapandan sonra ikinci dövrlə hər ədədi `orta` ilə müqayisə edə bilək.","verify_stdin":"3\n10\n20\n30"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('5fc5bc8d-b94a-4200-8b19-2c462aa361f4', 'bfcd68b3-39e2-48ab-8ea3-5301ca11b458', 'az', 'explanation', 22, 'Çətinlik: Birinci və sonuncu elementin yerini dəyiş', '{"text":"Əvvəl N (N ≥ 2), sonra N tam ədəd oxuyub siyahıya yığ. Siyahının birinci (`[0]`) və sonuncu (`[-1]`) elementinin yerini dəyiş və dəyişdirilmiş siyahını `print(ededler)` ilə çap et. İpucu: Dərs 1.3-də iki dəyişənin yerini `muveqqeti` dəyişənlə necə dəyişdiyini xatırla.","language":"python","reveal_title":"Əvvəlcə özün cəhd et — Nümunə həlli və izahı göstər","reveal_code":"n = int(input())\nededler = []\nfor i in range(n):\n    ededler.append(int(input()))\nmuveqqeti = ededler[0]\nededler[0] = ededler[-1]\nededler[-1] = muveqqeti\nprint(ededler)","verify_stdin":"3\n10\n20\n30","reveal_explanation":"Birbaşa `ededler[0] = ededler[-1]` yazsaq, köhnə `ededler[0]` dəyəri itər. Ona görə əvvəl `muveqqeti = ededler[0]` ilə onu saxlayırıq, sonra sonuncunu birinciyə, `muveqqeti`-ni isə sonuncuya yazırıq."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('ecf489d3-a1e8-4a90-8797-37511182521a', 'bfcd68b3-39e2-48ab-8ea3-5301ca11b458', 'az', 'quiz', 23, 'Dərs 5.1 üzrə qısa test', '{"display_mode":"inline"}'::jsonb, NULL, '6563b031-45ad-4541-8a43-9774c3f2f1e2', true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('1af00531-b325-4ea7-83bf-838b71bbfe47', 'bfcd68b3-39e2-48ab-8ea3-5301ca11b458', 'az', 'summary', 24, 'Dərsin Xülasəsi', '{"key_takeaways":["Siyahı `[...]` ilə yaradılır, indekslər 0-dan başlayır, `-1` sonuncu elementdir.","Siyahı dəyişəbiləndir (mutable): `siyahi[i] = yeni` ilə elementi yerində dəyişmək olar.","`append(x)` sona əlavə edir (geri `None` qaytarır!), `pop()` sondan silir və silinəni qaytarır.","Bütün elementlərə əvvəl baxıb sonra qərar vermək lazım olduqda məlumatları siyahıya yığırıq."],"completion_criteria":["Dövrlə oxunan dəyərləri boş siyahıya `append()` ilə yığa bilirəm","İndeks vasitəsilə siyahının elementini oxuya və dəyişə bilirəm","`a.append(x)` ilə `a = a.append(x)` arasındakı fərqi bilirəm"],"next_step_hint":"Növbəti dərsdə siyahılar üzərində daha güclü əməliyyatları — dilimləməni (`a[1:4]`), `split()`/`join()`, `sum()`/`min()`/`max()`/`sorted()` funksiyalarını və siyahı eyni-referans (aliasing) qaydasını öyrənəcəyik."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('8ae37080-51b5-4183-8b35-c9edff9f0f5b', '07c4692f-ce69-435b-86a6-d4e81136a465', 'az', 'paragraph', 1, 'Niyə bu mövzunu öyrənirik?', '{"text":"İstifadəçi bir sətirdə `\"10 20 30\"` yazanda onu necə ayrı ədədlərə bölək? Siyahıdakı ən böyük qiyməti, cəmi və ya sıralanmış formanı bir sətirdə necə tapaq? Bəs niyə `b = a` yazıb `b`-ni dəyişəndə `a` da öz-özünə dəyişir? Bu dərs həm gündəlik alətləri, həm də Python-un yaddaşda siyahıları necə saxladığını öyrədir.","objectives":["`siyahi[start:stop:step]` ilə siyahının alt-hissəsini (dilimini) götürmək","`sum()`, `min()`, `max()` və `sorted()` hazır funksiyalarını tətbiq etmək","Mətni `.split()` ilə sözlər siyahısına, siyahını `\" \".join(...)` ilə mətnə çevirmək","`remove()`, `count()`, `index()` metodlarından düzgün istifadə etmək","`b = a` (eyni siyahıya iki ad) ilə `b = a[:]` (müstəqil surət) arasındakı yaddaş fərqini izah etmək"],"prerequisites":["Dərs 3.1: mətn dilimləməsi","Dərs 5.1: siyahı yaratmaq, `append()`, `for` ilə gəzmək"]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('a748be2a-69d9-4521-8966-632a3e2520bd', '07c4692f-ce69-435b-86a6-d4e81136a465', 'az', 'heading', 2, NULL, '{"level":2,"text":"Siyahılar üçün hazır alətlər və \"iki ad, bir siyahı\" qaydası"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('6650d508-2071-418c-8342-7062ed48982b', '07c4692f-ce69-435b-86a6-d4e81136a465', 'az', 'paragraph', 3, NULL, '{"text":"1) **Dilimləmə:** eynilə mətnlərdəki kimidir: `a[1:4]` 1, 2, 3-cü indekslərdən ibarət YENİ siyahı verir (`4` daxil deyil).\n\n2) **Riyazi və sıralama funksiyaları:** rəqəm siyahıları üçün `sum(a)` cəmi, `min(a)` ən kiçiyi, `max(a)` ən böyüyü, `sorted(a)` isə kiçikdən böyüyə sıralanmış **yeni** siyahını verir.\n\n3) **Mətn ↔ Siyahı körpüsü:** `\"alma armud nar\".split()` boşluqlara görə bölüb `[\"alma\", \"armud\", \"nar\"]` siyahısı qaytarır. `\"-\".join([\"2026\", \"11\", \"27\"])` isə mətn siyahısını `\"-\"` ilə birləşdirib `\"2026-11-27\"` qaytarır.\n\n4) **Çox vacib yaddaş qaydası:** `a = [1, 2]` yazıb sonra `b = a` yazanda yaddaşda yeni siyahı YARANMIR! `a` və `b` eyni siyahıya baxan iki etiket olur; `b.append(3)` etsən, `a` da `[1, 2, 3]` olacaq. Müstəqil surət (kopya) üçün `b = a[:]` və ya `b = a.copy()` yazılır."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('0d2400b2-7a97-47d2-8754-2355945dcca3', '07c4692f-ce69-435b-86a6-d4e81136a465', 'az', 'example', 4, 'Analogiya: Google Docs ortaq sənəd linki vs. faylın kopyası', '{"scenario":"`b = a` dostuna eyni Google Docs sənədinin linkini göndərmək kimidir: dostun sənəddə nəsə silsə, sən baxanda da silinmiş görəcəksən (çünki sənəd təkdir). `b = a[:]` isə faylın \"Make a copy\" (surətini çıxar) düyməsini basıb ayrı fayl yaratmaqdır: biri dəyişəndə o biri dəyişmir.","language":"python","walkthrough":"Dərs 1.3-də `x = 5; y = x; x = 7` nümunəsində `int` dəyişməz (immutable) olduğu üçün problem çıxmırdı. Siyahı isə dəyişəbilən (mutable) obyektdir: `b[0] = 99` və ya `b.append(99)` yaddaşdakı həmin ortaq siyahı obyektinin içini dəyişdirir."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('2555c73e-e5cc-4d01-8601-b097aef9ed95', '07c4692f-ce69-435b-86a6-d4e81136a465', 'az', 'heading', 5, NULL, '{"level":2,"text":"Texniki izah: dilimləmə, split/join, sorted() vs .sort()"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('56e9c4b4-9438-4853-8045-33b08db68f72', '07c4692f-ce69-435b-86a6-d4e81136a465', 'az', 'paragraph', 6, NULL, '{"text":"1) `a[start:stop:step]` həmişə **yeni siyahı** qaytarır. `a[::-1]` siyahını tərsinə çevrilmiş yeni siyahı kimi verir, `a[:]` isə tam səthi surətini (shallow copy) çıxarır.\n2) `s.split()` arqumentsiz çağırıldıqda ardıcıl bütün boşluqlara görə bölür. `s.split(\",\")` vergülə görə bölür. Diqqət: `split()` həmişə **mətnlərdən (`str`) ibarət siyahı** qaytarır; içində rəqəmlər varsa dövrlə `int()`-ə çevirmək lazımdır.\n3) `ayirici.join(siyahi)` yalnız bütün elementləri `str` olan siyahı ilə işləyir (içində `int` varsa `TypeError` verir).\n4) `sorted(a)` əsl siyahıya toxunmur, sıralanmış **yeni** siyahı qaytarır. `a.sort()` isə siyahını yerində dəyişir və geri `None` qaytarır."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('c3615eb6-e039-4c5c-81d5-9413c9bc6f16', '07c4692f-ce69-435b-86a6-d4e81136a465', 'az', 'code', 7, 'Dilimləmə, split/join və hazır funksiyalar', '{"language":"python","filename":"list_ops_sintaksis.py","code":"a = [40, 10, 30, 20]\nprint(a[1:3])\nprint(sum(a), min(a), max(a))\nprint(sorted(a))\nsozler = \"Python cox sadedir\".split()\nprint(\"-\".join(sozler))","expected_output":"[10, 30]\n100 10 40\n[10, 20, 30, 40]\nPython-cox-sadedir"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('2ae3fdb8-61f6-4d28-84dd-a542527117c6', '07c4692f-ce69-435b-86a6-d4e81136a465', 'az', 'code', 8, 'Nümunə 1: dilimləmə və hazır funksiyalar (sum, min, max, sorted)', '{"language":"python","filename":"list_funksiyalar.py","code":"ballar = [75, 90, 60, 85, 100]\nprint(\"İlk 3:\", ballar[:3])\nprint(\"Son 2:\", ballar[-2:])\nprint(\"Tərsi:\", ballar[::-1])\nprint(\"Min:\", min(ballar), \"Max:\", max(ballar), \"Cəm:\", sum(ballar))\nprint(\"Sıralı:\", sorted(ballar))\nprint(\"Əsl siyahı dəyişmədi:\", ballar)","expected_output":"İlk 3: [75, 90, 60]\nSon 2: [85, 100]\nTərsi: [100, 85, 60, 90, 75]\nMin: 60 Max: 100 Cəm: 410\nSıralı: [60, 75, 85, 90, 100]\nƏsl siyahı dəyişmədi: [75, 90, 60, 85, 100]"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('9db5f556-da2b-496a-8aa9-99f0aa46807e', '07c4692f-ce69-435b-86a6-d4e81136a465', 'az', 'explanation', 9, 'Sətir-sətir izah və İcra addımları', '{"text":"Dilimləmə və `sorted()` yeni siyahı yaradır, `ballar` siyahısının özü isə dəyişmir.","steps":[{"line":2,"note":"`ballar[:3]` → 0, 1, 2-ci indekslər: `[75, 90, 60]`."},{"line":3,"note":"`ballar[-2:]` → sondan 2-ci elementdən axıra qədər: `[85, 100]`."},{"line":4,"note":"`ballar[::-1]` → addım -1 olduğu üçün sondan əvvələ yeni siyahı."},{"line":6,"note":"`sorted(ballar)` artan sıra ilə yeni siyahı qaytarır; 7-ci sətir təsdiq edir ki, `ballar` əvvəlki sırasındadır."}]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('290225ef-8daf-4e2f-85d1-aa74d26ad869', '07c4692f-ce69-435b-86a6-d4e81136a465', 'az', 'code', 10, 'Nümunə 2: bir sətirdə yazılmış ədədləri split() ilə oxumaq', '{"language":"python","filename":"split_join.py","code":"setir = \"10 25 15\"\nhisseler = setir.split()\nprint(\"Mətn siyahısı:\", hisseler)\nededler = []\nfor h in hisseler:\n    ededler.append(int(h))\nprint(\"Ədəd siyahısı:\", ededler, \"Cəm:\", sum(ededler))","expected_output":"Mətn siyahısı: [''10'', ''25'', ''15'']\nƏdəd siyahısı: [10, 25, 15] Cəm: 50"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('155cd788-f239-407a-8d17-6712111c19b1', '07c4692f-ce69-435b-86a6-d4e81136a465', 'az', 'explanation', 11, 'Sətir-sətir izah və İcra addımları', '{"text":"`.split()` mətni boşluqlara görə bölür, amma elementlər hələ `str` olur; dövrlə `int()`-ə çeviririk.","steps":[{"line":2,"note":"`\"10 25 15\".split()` → `[''10'', ''25'', ''15'']`."},{"line":5,"note":"Hər `h` mətnini `int(h)` ilə tam ədədə çevirib `ededler` siyahısına əlavə edirik."},{"line":7,"note":"İndi `sum(ededler)` ilə riyazi cəmi (50) tapmaq mümkündür."}]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('a29d8a51-ec35-4715-8819-619de6de535d', '07c4692f-ce69-435b-86a6-d4e81136a465', 'az', 'code', 12, 'Nümunə 3: b = a (ortaqlıq) və b = a[:] (müstəqil surət)', '{"language":"python","filename":"list_aliasing.py","code":"a = [1, 2]\nb = a\nb.append(3)\nprint(\"Ortaq:\", a, b)\nc = a[:]\nc.append(99)\nprint(\"Surətdən sonra a:\", a, \"c:\", c)","expected_output":"Ortaq: [1, 2, 3] [1, 2, 3]\nSurətdən sonra a: [1, 2, 3] c: [1, 2, 3, 99]"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('f156e461-d113-4bf9-8e6b-8c36a813ec3a', '07c4692f-ce69-435b-86a6-d4e81136a465', 'az', 'explanation', 13, 'Sətir-sətir izah və İcra addımları', '{"text":"Bu nümunəni diqqətlə izlə: `b = a` və `c = a[:]` tamamilə fərqli davranır.","steps":[{"line":2,"note":"`b = a` — `b` adı `a` ilə EYNİ siyahı obyektinə bağlanır."},{"line":3,"note":"`b.append(3)` həmin tək siyahını dəyişir, ona görə `a` da `[1, 2, 3]` görünür."},{"line":5,"note":"`c = a[:]` — bütün elementlərin yeni siyahıya surətini çıxarır."},{"line":6,"note":"`c.append(99)` yalnız `c`-ni dəyişir; `a` `[1, 2, 3]` olaraq qalır."}]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('c3670de9-4076-4642-8b07-59d52ede52b8', '07c4692f-ce69-435b-86a6-d4e81136a465', 'az', 'warning', 14, 'Xəta 1: split() nəticəsini int()-ə çevirmədən sum() etmək', '{"text":"`split()` mətn siyahısı qaytarır, `sum()` isə yalnız ədədləri toplaya bilir.","common_mistake":"hisseler = \"10 20 30\".split()\nprint(sum(hisseler))","why_it_happens":"`hisseler` içində `''10''`, `''20''`, `''30''` mətnləri var. `sum()` başlanğıc 0 ədədinin üzərinə mətn gələ bilmir və `TypeError` verir.","corrected_code":"hisseler = \"10 20 30\".split()\nededler = []\nfor h in hisseler:\n    ededler.append(int(h))\nprint(sum(ededler))","expected_error":"TypeError"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('7de73f10-7bbe-4583-8e97-179159bcba36', '07c4692f-ce69-435b-86a6-d4e81136a465', 'az', 'warning', 15, 'Xəta 2: ədəd siyahısını birbaşa join() etmək', '{"text":"`join()` yalnız mətn (`str`) elementlərini birləşdirə bilir.","common_mistake":"a = [1, 2, 3]\nprint(\"-\".join(a))","why_it_happens":"`a` siyahısının elementləri `int` növündədir. `join` isə `str` gözləyir və `TypeError: sequence item 0: expected str instance, int found` verir.","corrected_code":"a = [1, 2, 3]\nmetnler = []\nfor x in a:\n    metnler.append(str(x))\nprint(\"-\".join(metnler))","expected_error":"TypeError"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('85134443-148d-444c-8738-fbce234d795a', '07c4692f-ce69-435b-86a6-d4e81136a465', 'az', 'warning', 16, 'Xəta 3: siyahı üzərində dövr gedərkən həmin siyahıdan element silmək', '{"text":"Dövr gedən siyahıdan `.remove()` etdikdə elementlər sola sürüşür və növbəti element ötürülür!","common_mistake":"a = [2, 4, 5, 7]\nfor x in a:\n    if x % 2 == 0:\n        a.remove(x)\nprint(a)","why_it_happens":"0-cı indeksdəki `2` silinəndə `4` 0-cı indeksə sürüşür, amma dövr 1-ci indeksə (`5`-ə) keçir və `4` yoxlanmadan qalır (`[4, 5, 7]` çıxır). Düzgün yol: uyğun elementləri YENİ siyahıya yığmaqdır.","corrected_code":"a = [2, 4, 5, 7]\ntekler = []\nfor x in a:\n    if x % 2 != 0:\n        tekler.append(x)\nprint(tekler)"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('82415723-1d07-4166-88e4-f04be8af105e', '07c4692f-ce69-435b-86a6-d4e81136a465', 'az', 'exercise', 17, 'Praktik Tapşırıq: Bir sətirdəki ədədlərin cəmi və ən böyüyü', '{"display_mode":"inline"}'::jsonb, '2e0d6a66-f131-4f8f-8476-259be5cc67a9', NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('4775f9a7-3bde-4100-8528-baee91051fc2', '07c4692f-ce69-435b-86a6-d4e81136a465', 'az', 'explanation', 18, 'Həll və izah: Bir sətirdəki ədədlərin cəmi və ən böyüyü', '{"text":"Əvvəlcə tapşırığı özün həll etməyə çalış. Ancaq ilişəndə və ya yoxlamaq istəyəndə aşağıdakı həllə bax.","language":"python","reveal_title":"Həlli və izahı göstər","reveal_code":"hisseler = input().split()\nededler = []\nfor h in hisseler:\n    ededler.append(int(h))\nprint(f\"Cəm: {sum(ededler)}, Maks: {max(ededler)}\")","reveal_explanation":"`input().split()` mətn siyahısı verir. Dövrlə hər biri `int(h)` olaraq `ededler` siyahısına yığılır, sonra `sum(ededler)` və `max(ededler)` f-string ilə çap edilir.","verify_stdin":"10 4 25 8"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('9755d553-a7f5-4cb6-83a8-597afcd10e47', '07c4692f-ce69-435b-86a6-d4e81136a465', 'az', 'exercise', 19, 'Praktik Tapşırıq: Sözlərin sırasını tərsinə çevir', '{"display_mode":"inline"}'::jsonb, 'c3c65afa-4f9c-4cca-8d33-ba85b6ddb55a', NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('a2a5ddfe-23a8-4344-8d05-ce82f324c65b', '07c4692f-ce69-435b-86a6-d4e81136a465', 'az', 'explanation', 20, 'Həll və izah: Sözlərin sırasını tərsinə çevir', '{"text":"Əvvəlcə tapşırığı özün həll etməyə çalış. Ancaq ilişəndə və ya yoxlamaq istəyəndə aşağıdakı həllə bax.","language":"python","reveal_title":"Həlli və izahı göstər","reveal_code":"sozler = input().split()\nters = sozler[::-1]\nprint(\" \".join(ters))","reveal_explanation":"`split()` cümləni sözlər siyahısına bölür (`[\"Mən\", \"Python\", \"öyrənirəm\"]`). `sozler[::-1]` siyahını tərsinə çevirir, `\" \".join(ters)` isə yenidən boşluqla birləşdirir.","verify_stdin":"Mən Python öyrənirəm"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('2430ae67-1ae0-4218-8e44-e0fd031dcaa5', '07c4692f-ce69-435b-86a6-d4e81136a465', 'az', 'exercise', 21, 'Praktik Tapşırıq: Ən kiçik və ən böyük olmadan ortalama (Olimpiada qaydası)', '{"display_mode":"inline"}'::jsonb, '8586062a-f068-40f0-80c9-beb363eae05e', NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('c8050d02-3eb5-44e1-8b15-bb940773005e', '07c4692f-ce69-435b-86a6-d4e81136a465', 'az', 'explanation', 22, 'Həll və izah: Ən kiçik və ən böyük olmadan ortalama (Olimpiada qaydası)', '{"text":"Əvvəlcə tapşırığı özün həll etməyə çalış. Ancaq ilişəndə və ya yoxlamaq istəyəndə aşağıdakı həllə bax.","language":"python","reveal_title":"Həlli və izahı göstər","reveal_code":"hisseler = input().split()\nxallar = []\nfor h in hisseler:\n    xallar.append(int(h))\nsirali = sorted(xallar)\norta_xallar = sirali[1:-1]\nprint(sum(orta_xallar))","reveal_explanation":"`sorted(xallar)` xalları artan sıra ilə düzür: 0-cı indeks ən kiçik, sonuncu (`-1`) isə ən böyük olur. `sirali[1:-1]` dilimi 1-ci indeksdən sonuncudan əvvəlkiyə qədər götürür (yəni hər iki ucu kəsir) və `sum()` onların cəmini hesablayır.","verify_stdin":"10 2 8 5 9"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('31ad7c72-da36-475e-8d40-26ae112d1a2a', '07c4692f-ce69-435b-86a6-d4e81136a465', 'az', 'explanation', 23, 'Çətinlik: Sıranı pozmadan təkrarlananları sil', '{"text":"İstifadəçi bir sətirdə boşluqla ayrılmış sözlər daxil edir (məsələn `alma nar alma armud nar`). İlk rast gəlinmə sırasını QORUYARAQ təkrarlanan sözləri sil və nəticəni boşluqla birləşdirib çap et (`alma nar armud`). İpucu: boş `unikal = []` siyahısı yarat; hər söz üçün `if soz not in unikal:` doğru olduqda əlavə et.","language":"python","reveal_title":"Əvvəlcə özün cəhd et — Nümunə həlli və izahı göstər","reveal_code":"sozler = input().split()\nunikal = []\nfor s in sozler:\n    if s not in unikal:\n        unikal.append(s)\nprint(\" \".join(unikal))","verify_stdin":"alma nar alma armud nar","reveal_explanation":"`unikal` siyahısı yalnız daha əvvəl görünməmiş sözləri qəbul edir (`if s not in unikal:`). Beləliklə həm təkrarlar atılır, həm də sözlərin ilk gəliş sırası dəqiq qorunur."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('3f96af6d-b7cb-4814-89c9-5188bdf39d71', '07c4692f-ce69-435b-86a6-d4e81136a465', 'az', 'quiz', 24, 'Dərs 5.2 üzrə qısa test', '{"display_mode":"inline"}'::jsonb, NULL, '9d262820-76b2-402c-8065-771bcf2e6ea3', true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('800e39c1-6535-4db7-8d4d-1a5fc942f8c5', '07c4692f-ce69-435b-86a6-d4e81136a465', 'az', 'summary', 25, 'Dərsin Xülasəsi', '{"key_takeaways":["`a[start:stop:step]` yeni siyahı qaytarır; `a[::-1]` tərsini, `a[:]` isə müstəqil surətini verir.","`sum()`, `min()`, `max()`, `sorted()` siyahılarla işləyən ən vacib hazır funksiyalardır.","`split()` mətni siyahıya bölür, `join()` mətn siyahısını birləşdirir.","`b = a` eyni siyahıya ikinci ad verir; müstəqil kopya üçün `b = a[:]` yaz. Dövr gedən siyahıdan birbaşa element silmə."],"completion_criteria":["Bir sətirdə verilmiş ədədləri `split()` ilə oxuyub ədəd siyahısına çevirə bilirəm","`b = a` və `b = a[:]` arasındakı fərqi izah edə bilirəm","`sorted(a)` ilə `a.sort()` fərqini bilirəm"],"next_step_hint":"Siyahılar dəyişəbiləndir. Bəs elə məlumatlar var ki, proqram boyu dəyişməsinə qəti qadağa qoymaq və ya eyni dəyərin iki dəfə təkrarlanmasına imkan verməmək istəyirik — növbəti dərsdə Kortejləri (`tuple`) və Çoxluqları (`set`) öyrənəcəyik."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('aaa6e03a-7162-4fbd-8545-93206b7ef600', 'c91e4d5f-b672-499f-8637-36d54ba8d641', 'az', 'paragraph', 1, 'Niyə bu mövzunu öyrənirik?', '{"text":"Siyahı hər işə yarayır, amma iki halda daha uyğun kolleksiya var: (1) Xəritədə Bakının koordinatı `(40.4093, 49.8671)` və ya həftənin günləri kimi **heç vaxt təsadüfən dəyişdirilməməli** sabit qruplar üçün **kortej (`tuple`)**; (2) Sayta daxil olan unikal istifadəçilər kimi **təkrara icazə verilməyən** və içində ildırım sürəti ilə axtarış edilən toplular üçün **çoxluq (`set`)**.","objectives":["Dairəvi mötərizə `(...)` ilə `tuple` yaratmaq və onun dəyişməz (`immutable`) olduğunu bilmək","Kortej açılışı (`x, y = koordinat` və `a, b = b, a`) yazmaq","`set()` və `{...}` ilə çoxluq yaratmaq, təkrarların avtomatik silindiyini görmək","`add()` və `discard()` ilə çoxluğa element əlavə/silmək","İki çoxluğun ortaq elementlərini (`&`), birləşməsini (`|`) və fərqini (`-`) tapmaq","`list`, `tuple` və `set` arasında nə vaxt hansını seçməli olduğunu müəyyənləşdirmək"],"prerequisites":["Dərs 5.1 və 5.2: siyahılar (`list`), indeks və dəyişəbilənlik anlayışı"]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('f5183a83-aa42-4005-8efa-da973f83a892', 'c91e4d5f-b672-499f-8637-36d54ba8d641', 'az', 'heading', 2, NULL, '{"level":2,"text":"Kortej (tuple) və Çoxluq (set) nədir?"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('777f844f-9db5-4bb8-8f45-1b918d5132be', 'c91e4d5f-b672-499f-8637-36d54ba8d641', 'az', 'paragraph', 3, NULL, '{"text":"**Kortej (`tuple`)** — dəyişməz siyahıdır. Kvadrat mötərizə əvəzinə dairəvi mötərizə ilə yazılır: `gunler = (\"B.e.\", \"Ç.a.\", \"Ç.\")`. İndekslə oxumaq olur (`gunler[0]`), amma elementini dəyişmək, əlavə etmək və ya silmək **olmaz**.\n\n**Açılış (unpacking):** `koord = (40, 50)` olduqda `en, uzun = koord` yazsaq, `en = 40` və `uzun = 50` olur.\n\n**Çoxluq (`set`)** — fiqurlu mötərizə `{1, 2, 3}` ilə yazılan **təkrarsız** və **sırasız** elementlər toplusudur. `{1, 2, 2, 3}` yazsan belə, Python təkrarı atıb `{1, 2, 3}` saxlayır. Sırasız olduğu üçün çoxluqda indeks (`s[0]`) YOXDUR!"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('6e849b43-a82d-47b3-884c-ee3ccfbc9d9c', 'c91e4d5f-b672-499f-8637-36d54ba8d641', 'az', 'example', 4, 'Analogiya: pasport məlumatı (tuple) və klub üzvlük siyahısı (set)', '{"scenario":"Pasportda doğum tarixi `(27, 11, 2005)` möhürlənib — üstündən qələmlə silib dəyişmək olmaz (`tuple`). Klubun üzvlük torbasında (`set`) isə hər adamın adı yalnız BİR dəfə ola bilər (eyni adam iki dəfə üzv yazılıb iki səs verə bilməz) və torbada \"0-cı üzv, 1-ci üzv\" sırası yoxdur — yalnız \"bu adam üzvdürmü?\" (`in`) sualı var.","language":"python","walkthrough":"Texniki detal: boş fiqurlu mötərizə `{}` çoxluq DEYİL, növbəti dərsdə öyrənəcəyimiz lüğətdir (`dict`). Ona görə **boş çoxluq yalnız `set()`** ilə yaradılır. Tək elementli kortejdə isə vergül məcburidir: `(5,)` kortejdir, `(5)` isə sadəcə mötərizədə ədəd `5`-dir."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('fdfa699f-e6e0-4186-84da-f0bdebac48cd', 'c91e4d5f-b672-499f-8637-36d54ba8d641', 'az', 'heading', 5, NULL, '{"level":2,"text":"Texniki izah: tuple açılışı və set əməliyyatları"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('b463a591-7176-4b72-8061-8dd3e4e611df', 'c91e4d5f-b672-499f-8637-36d54ba8d641', 'az', 'paragraph', 6, NULL, '{"text":"1) **Tuple:** `t = (10, 20)`. `t[0]` oxunur, `t[0] = 99` isə `TypeError` verir. Açılış (`a, b = t`) sağdakı elementlərin sayı soldakı dəyişənlərin sayına bərabər olduqda işləyir. Bunun sayəsində Python-da iki dəyişənin yerini əlavə dəyişənsiz `a, b = b, a` ilə bir sətirdə dəyişmək olur.\n2) **Set:** `s = {10, 20}` və ya `s = set([1, 2, 2])`. Element əlavə etmək: `s.add(30)`. Element silmək: `s.discard(20)` (element yoxdursa xəta vermir; `s.remove(20)` isə yoxdursa `KeyError` verir).\n3) **Çoxluq cəbri:** `a & b` — kəsişmə (hər ikisində olanlar); `a | b` — birləşmə (ən azı birində olanlar); `a - b` — fərq (`a`-da olub `b`-də olmayanlar). Çoxluğu çap etməzdən əvvəl sabit sıra üçün `sorted(s)` istifadə etmək tövsiyə olunur (çünki `set`-in öz çap sırası sabit deyil)."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('25d42657-6408-4579-8b08-667c054ff9b6', 'c91e4d5f-b672-499f-8637-36d54ba8d641', 'az', 'code', 7, 'Tuple və Set sintaksisi', '{"language":"python","filename":"tuple_set_sintaksis.py","code":"noqte = (3, 7)\nx, y = noqte\nprint(f\"x={x}, y={y}\")\na = {1, 2, 2, 3}\nb = {2, 3, 4}\nprint(\"Unikal a:\", sorted(a))\nprint(\"Ortaq:\", sorted(a & b))\nprint(\"Fərq a-b:\", sorted(a - b))","expected_output":"x=3, y=7\nUnikal a: [1, 2, 3]\nOrtaq: [2, 3]\nFərq a-b: [1]"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('8ff7da97-0302-4c16-885c-96b0d60692c2', 'c91e4d5f-b672-499f-8637-36d54ba8d641', 'az', 'code', 8, 'Nümunə 1: kortej (tuple), açılış və bir sətirdə yer dəyişmə', '{"language":"python","filename":"tuple_numune.py","code":"telebe = (\"Aysel\", 19, \"Bakı\")\nprint(\"Ad:\", telebe[0], \"Uzunluq:\", len(telebe))\nad, yas, seher = telebe\nprint(f\"{ad} ({yas}) - {seher}\")\na = 5\nb = 9\na, b = b, a\nprint(\"Yer dəyişdi:\", a, b)","expected_output":"Ad: Aysel Uzunluq: 3\nAysel (19) - Bakı\nYer dəyişdi: 9 5"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('2c90bbbb-d2b7-4ac8-8c1d-40bd425111c4', 'c91e4d5f-b672-499f-8637-36d54ba8d641', 'az', 'explanation', 9, 'Sətir-sətir izah və İcra addımları', '{"text":"Kortejdən həm indekslə, həm də birbaşa dəyişənlərə açılışla (`ad, yas, seher = telebe`) istifadə edirik.","steps":[{"line":1,"note":"3 elementli dəyişməz kortej yaradılır."},{"line":3,"note":"Açılış: 0-cı element `ad`-a, 1-ci `yas`-a, 2-ci `seher`-ə düşür."},{"line":7,"note":"`a, b = b, a` sağda `(9, 5)` korteji qurub soldakı `a` və `b`-yə açır."}]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('7c0767be-349c-4013-8cab-7562b93ffc34', 'c91e4d5f-b672-499f-8637-36d54ba8d641', 'az', 'code', 10, 'Nümunə 2: tək elementli kortej tələsi: (5) vs (5,)', '{"language":"python","filename":"tek_tuple.py","code":"adi_eded = (5)\nkortej = (5,)\nprint(type(adi_eded), adi_eded)\nprint(type(kortej), kortej, len(kortej))","expected_output":"<class ''int''> 5\n<class ''tuple''> (5,) 1"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('69be8990-96f7-4417-83f3-1728802d69c5', 'c91e4d5f-b672-499f-8637-36d54ba8d641', 'az', 'explanation', 11, 'Sətir-sətir izah və İcra addımları', '{"text":"Korteji yaradan əslində mötərizə yox, içindəki vergüldür.","steps":[{"line":1,"note":"`(5)` riyazi mötərizə kimi oxunur, nəticə adi `int` `5`-dir."},{"line":2,"note":"`(5,)` sonunda vergül olduğu üçün 1 elementli `tuple` yaradır."}]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('8268d80b-81ce-4619-842a-f29bb9b8b53d', 'c91e4d5f-b672-499f-8637-36d54ba8d641', 'az', 'code', 12, 'Nümunə 3: set ilə təkrarları silmək və iki qrupu müqayisə etmək', '{"language":"python","filename":"set_numune.py","code":"python_kurs = {\"Aysel\", \"Murad\", \"Aysel\", \"Ləman\"}\nsql_kurs = {\"Murad\", \"Orxan\"}\npython_kurs.add(\"Nigar\")\nprint(\"Python say:\", len(python_kurs))\nprint(\"Hər ikisində:\", sorted(python_kurs & sql_kurs))\nprint(\"Yalnız Python:\", sorted(python_kurs - sql_kurs))","expected_output":"Python say: 4\nHər ikisində: [''Murad'']\nYalnız Python: [''Aysel'', ''Ləman'', ''Nigar'']"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('5051f1c8-c36f-4b32-8c49-cde35834f8a7', 'c91e4d5f-b672-499f-8637-36d54ba8d641', 'az', 'explanation', 13, 'Sətir-sətir izah və İcra addımları', '{"text":"`\"Aysel\"` iki dəfə yazılsa da çoxluqda bir dəfə saxlanılır. `&` ortaq tələbələri, `-` isə fərqi tapır.","steps":[{"line":1,"note":"Təkrar `\"Aysel\"` avtomatik silinir, çoxluqda 3 nəfər qalır."},{"line":3,"note":"`add(\"Nigar\")` 4-cü unikal üzvü əlavə edir."},{"line":5,"note":"`python_kurs & sql_kurs` hər iki kursda olanları (`Murad`) verir."},{"line":6,"note":"`python_kurs - sql_kurs` Python-da olub SQL-də olmayanları verir."}]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('30ade89e-4f6b-446a-8d66-faa8e32f93dd', 'c91e4d5f-b672-499f-8637-36d54ba8d641', 'az', 'warning', 14, 'Xəta 1: kortejin elementini dəyişməyə çalışmaq (TypeError)', '{"text":"`tuple` dəyişməzdir — indeksə yeni dəyər yazmaq olmaz.","common_mistake":"koord = (40, 50)\nkoord[0] = 41","why_it_happens":"`tuple` dəyişməz obyektdir (`''tuple'' object does not support item assignment`). Dəyişməli məlumatdırsa `list` istifadə et və ya yeni `tuple` yarat.","corrected_code":"koord = (40, 50)\nkoord = (41, koord[1])\nprint(koord)","expected_error":"TypeError"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('d3507d93-89ec-42fa-8432-acd5fac8c937', 'c91e4d5f-b672-499f-8637-36d54ba8d641', 'az', 'warning', 15, 'Xəta 2: çoxluğa indekslə müraciət etmək (TypeError)', '{"text":"`set` sırasızdır — onun 0-cı və ya 1-ci elementi yoxdur.","common_mistake":"s = {10, 20, 30}\nprint(s[0])","why_it_happens":"Çoxluqda elementlərin sıra nömrəsi olmur (`''set'' object is not subscriptable`). İndeks lazımdırsa `sorted(s)` və ya `list(s)` ilə siyahıya çevir.","corrected_code":"s = {10, 20, 30}\nsirali = sorted(s)\nprint(sirali[0])","expected_error":"TypeError"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('23f85200-67bb-4965-83c7-a5225f97e0d9', 'c91e4d5f-b672-499f-8637-36d54ba8d641', 'az', 'warning', 16, 'Xəta 3: boş çoxluq üçün {} yazmaq', '{"text":"`{}` boş lüğət (`dict`) yaradır, onun `.add()` metodu yoxdur.","common_mistake":"s = {}\ns.add(5)","why_it_happens":"Python-da `{}` tarixən lüğət (`dict`) üçün ayrılıb və `dict`-də `.add()` metodu yoxdur (`AttributeError`). Boş çoxluq həmişə `set()` ilə yaradılır.","corrected_code":"s = set()\ns.add(5)\nprint(len(s))","expected_error":"AttributeError"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('d94750d7-4808-4c6e-8029-f237398ab33a', 'c91e4d5f-b672-499f-8637-36d54ba8d641', 'az', 'exercise', 17, 'Praktik Tapşırıq: Fərqli (unikal) sözlərin sayı', '{"display_mode":"inline"}'::jsonb, '27ed00d0-be45-4daf-855b-4658572921da', NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('d6f508f7-a56e-403b-8b31-7f0403aeb793', 'c91e4d5f-b672-499f-8637-36d54ba8d641', 'az', 'explanation', 18, 'Həll və izah: Fərqli (unikal) sözlərin sayı', '{"text":"Əvvəlcə tapşırığı özün həll etməyə çalış. Ancaq ilişəndə və ya yoxlamaq istəyəndə aşağıdakı həllə bax.","language":"python","reveal_title":"Həlli və izahı göstər","reveal_code":"sozler = input().lower().split()\nunikal = set(sozler)\nprint(len(unikal))","reveal_explanation":"`set(sozler)` siyahıdakı bütün təkrarları avtomatik silir. `len(unikal)` isə qalan fərqli sözlərin sayını verir.","verify_stdin":"Alma alma nar ALMA"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('c7b66230-3c7b-414d-8745-7fb57264377f', 'c91e4d5f-b672-499f-8637-36d54ba8d641', 'az', 'exercise', 19, 'Praktik Tapşırıq: İki siyahının ortaq elementləri', '{"display_mode":"inline"}'::jsonb, '8bdc7339-fad5-4e82-8d69-a78920c8c692', NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('e2fc9646-280a-4e46-8374-6c6562f6dc6c', 'c91e4d5f-b672-499f-8637-36d54ba8d641', 'az', 'explanation', 20, 'Həll və izah: İki siyahının ortaq elementləri', '{"text":"Əvvəlcə tapşırığı özün həll etməyə çalış. Ancaq ilişəndə və ya yoxlamaq istəyəndə aşağıdakı həllə bax.","language":"python","reveal_title":"Həlli və izahı göstər","reveal_code":"qrup1 = set(input().split())\nqrup2 = set(input().split())\nortaq = sorted(qrup1 & qrup2)\nif len(ortaq) == 0:\n    print(\"Yoxdur\")\nelse:\n    print(\" \".join(ortaq))","reveal_explanation":"`qrup1 & qrup2` hər iki çoxluqda olan adları tapır. `sorted(...)` onları əlifba sırası ilə siyahıya çevirir. Siyahı boşdursa `Yoxdur`, deyilsə `\" \".join(ortaq)` çap edilir.","verify_stdin":"Aysel Murad Orxan\nOrxan Ləman Aysel"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('b21e6f45-262c-45c4-8127-7499a778fc33', 'c91e4d5f-b672-499f-8637-36d54ba8d641', 'az', 'exercise', 21, 'Praktik Tapşırıq: Kortej açılışı ilə ən uzaq nöqtə', '{"display_mode":"inline"}'::jsonb, 'ff912664-208f-4733-82df-f49a42018339', NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('19fc0700-cb80-4f53-8ffe-ec29c3ad7c77', 'c91e4d5f-b672-499f-8637-36d54ba8d641', 'az', 'explanation', 22, 'Həll və izah: Kortej açılışı ilə ən uzaq nöqtə', '{"text":"Əvvəlcə tapşırığı özün həll etməyə çalış. Ancaq ilişəndə və ya yoxlamaq istəyəndə aşağıdakı həllə bax.","language":"python","reveal_title":"Həlli və izahı göstər","reveal_code":"n = int(input())\nnoqteler = []\nfor i in range(n):\n    h = input().split()\n    noqteler.append((int(h[0]), int(h[1])))\nen_uzaq = noqteler[0]\nfor x, y in noqteler:\n    ex, ey = en_uzaq\n    if x * x + y * y > ex * ex + ey * ey:\n        en_uzaq = (x, y)\nprint(en_uzaq)","reveal_explanation":"Hər sətir `(int(h[0]), int(h[1]))` korteji kimi siyahıya əlavə olunur. Dövr `for x, y in noqteler:` ilə hər korteji birbaşa `x` və `y`-ə açır və `x*x + y*y` məsafəsini müqayisə edir.","verify_stdin":"3\n1 2\n3 4\n2 2"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('c51c57d7-894d-4e4a-86a0-4723c68ec257', 'c91e4d5f-b672-499f-8637-36d54ba8d641', 'az', 'explanation', 23, 'Çətinlik: Pangram yoxlayıcısı (bütün saitlər varmı?)', '{"text":"İstifadəçi bir cümlə daxil edir. Cümlədə Azərbaycan əlifbasının bütün 9 saitinin (`\"aeəıioöuü\"`) hamısının iştirak edib-etmədiyini çoxluqlar (`set`) ilə yoxla. Hamısı varsa `Hamısı var`, əks halda neçə saitin çatışmadığını `Çatışmır: <say>` formatında çap et. İpucu: `saitler = set(\"aeəıioöuü\")` və `cumle_herfleri = set(input().lower())` qurub `saitler - cumle_herfleri` fərqinə bax!","language":"python","reveal_title":"Əvvəlcə özün cəhd et — Nümunə həlli və izahı göstər","reveal_code":"saitler = set(\"aeəıioöuü\")\nherfler = set(input().lower())\ncatismayan = saitler - herfler\nif len(catismayan) == 0:\n    print(\"Hamısı var\")\nelse:\n    print(f\"Çatışmır: {len(catismayan)}\")","verify_stdin":"Azərbaycan dili gözəl və ümumi öyrənmə üçündür","reveal_explanation":"`set(\"aeəıioöuü\")` 9 saitdən ibarət çoxluq yaradır. `saitler - herfler` fərqi saitlərdə olub cümlədə olmayan hərfləri verir. Fərqin uzunluğu 0-dırsa bütün saitlər işlənib."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('2c18a12c-c439-4dc5-8a6a-fb541742b4a5', 'c91e4d5f-b672-499f-8637-36d54ba8d641', 'az', 'quiz', 24, 'Dərs 5.3 üzrə qısa test', '{"display_mode":"inline"}'::jsonb, NULL, 'f2678f14-d76b-4a19-84be-0ae79981cbdf', true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('bc0f40bd-78fb-42a6-811d-310df0897172', 'c91e4d5f-b672-499f-8637-36d54ba8d641', 'az', 'summary', 25, 'Dərsin Xülasəsi', '{"key_takeaways":["`tuple` (`(a, b)`) dəyişməz ardıcıllıqdır; açılış (`x, y = t` və `a, b = b, a`) üçün çox rahatdır.","`set` (`{a, b}` və ya `set()`) təkrarsız və sırasız elementlər toplusudur (`in` yoxlaması çox sürətlidir).","İki çoxluq üçün `&` kəsişməni, `|` birləşməni, `-` isə fərqi verir."],"completion_criteria":["Nə vaxt `list`, nə vaxt `tuple`, nə vaxt `set` seçməli olduğumu bilirəm","Kortej açılışı ilə dəyişənləri ayırır və yerini dəyişirəm","Çoxluq əməliyyatları (`&`, `|`, `-`) ilə iki siyahını müqayisə edə bilirəm"],"next_step_hint":"Siyahı və kortejdə məlumata nömrə (indeks 0, 1, 2) ilə çatırıq. Bəs məlumata nömrə ilə yox, AD (açar) ilə çatmaq istəsək — məsələn `\"Aysel\"` yazanda onun telefon nömrəsini və ya balını tapmaq? Növbəti dərsdə Lüğətləri (`dict`) öyrənəcəyik."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('8d7c6b6a-f775-4c5e-8667-c1ffd6771cbe', '39c6f156-3eb5-4564-84ec-a9c105720431', 'az', 'paragraph', 1, 'Niyə bu mövzunu öyrənirik?', '{"text":"Telefon kitabçasında nömrəni \"17-ci sətir\" deyə axtarmırsan — dostunun ADINI (`\"Aysel\"`) yazırsan və qarşılığında nömrəsini görürsən. Məhsulun adına görə qiymətini, tələbənin adına görə balını, sözün mətndə neçə dəfə işləndiyini saxlamaq üçün Python-un ən güclü məlumat strukturu olan **lüğət (`dict`)** istifadə olunur.","objectives":["`{açar: dəyər}` sintaksisi ilə lüğət (`dict`) yaratmaq","`d[acar]` ilə dəyəri oxumaq, yeniləmək və yeni açar əlavə etmək","Mövcud olmayan açarda `KeyError` yarandığını bilmək və `acar in d` və ya `d.get(acar, default)` ilə qorunmaq","`for acar, deyer in d.items():` ilə lüğətin bütün cütlüklərini gəzmək","Lüğətdən istifadə edərək hərf və ya söz tezliyi sayğacı qurmaq"],"prerequisites":["Dərs 5.1–5.3: siyahılar, kortej açılışı (`a, b = ...`) və `in` operatoru"]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('f5959108-329d-4d75-8814-e9056e232c8f', '39c6f156-3eb5-4564-84ec-a9c105720431', 'az', 'heading', 2, NULL, '{"level":2,"text":"Lüğət (dict) nədir?"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('7b695f6d-09cc-4e78-8f85-e8689dea423c', '39c6f156-3eb5-4564-84ec-a9c105720431', 'az', 'paragraph', 3, NULL, '{"text":"**Lüğət (`dict`)** — fiqurlu mötərizə `{ }` içində saxlanılan **açar: dəyər (`key: value`)** cütlükləridir:\n`qiymetler = {\"çay\": 2, \"qəhvə\": 4}`.\n\nBurada `\"çay\"` **açardır (key)**, `2` isə onun **dəyəridir (value)**. Dəyəri oxumaq üçün kvadrat mötərizədə indeks yox, **açarın özünü** yazırıq: `qiymetler[\"çay\"]` → `2`.\n\nYeni cütlük əlavə etmək və ya mövcud açarın dəyərini dəyişmək eyni cür yazılır: `qiymetler[\"su\"] = 1`."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('16e3618d-dc5c-476a-8aac-f9bdc657e2db', '39c6f156-3eb5-4564-84ec-a9c105720431', 'az', 'example', 4, 'Real həyat bənzətməsi: otel açar lövhəsi', '{"scenario":"Otelin qəbul şöbəsində hər qutunun üzərində otaq adı/nömrəsi (açar) yazılıb, içində isə qonağın məlumatı (dəyər) var. Eyni adlı iki otaq ola bilməz (açarlar unikaldır). Qutunun içindəki məlumatı dəyişsən, köhnə məlumat yenisi ilə əvəz olunur.","language":"python","walkthrough":"Texniki qayda: lüğətdə **açarlar unikal** və **dəyişməz** (`str`, `int`, `tuple`) olmalıdır; dəyərlər isə istənilən növdə (hətta siyahı və ya başqa lüğət) ola bilər və təkrarlana bilər."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('4d2478e4-ef36-41fc-879d-2cf50c6e7b4d', '39c6f156-3eb5-4564-84ec-a9c105720431', 'az', 'heading', 5, NULL, '{"level":2,"text":"Texniki izah: KeyError, .get(), .items() və tezlik sayğacı"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('e60d1036-41cf-4606-8462-9857aa53f276', '39c6f156-3eb5-4564-84ec-a9c105720431', 'az', 'paragraph', 6, NULL, '{"text":"1) Boş lüğət `d = {}` kimi yaradılır. `d[acar] = deyer` açar yoxdursa əlavə edir, varsa dəyərini yeniləyir.\n2) Mövcud olmayan açarı `d[\"olmayan\"]` ilə oxumaq `KeyError` verir. Təhlükəsiz oxumaq üçün ya əvvəl `if \"olmayan\" in d:` ilə yoxlayırıq, ya da `d.get(\"olmayan\", 0)` çağırırıq (açar yoxdursa ikinci arqumenti — burada `0`-ı qaytarır).\n3) `acar in d` yalnız **açarların** içində axtarır, dəyərlərin içində yox!\n4) Dövr qurmaq: `for k in d:` açarları gəzir; `for k, v in d.items():` həm açarı, həm dəyəri kortej açılışı ilə verir.\n5) **Tezlik sayğacı şablonu:** `say[x] = say.get(x, 0) + 1` — `x` ilk dəfə gələndə `get` `0` verir və dəyər `1` olur; növbəti dəfələrdə mövcud sayın üzərinə `1` gəlir."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('d0363c77-9418-4158-808c-5a46636e1b65', '39c6f156-3eb5-4564-84ec-a9c105720431', 'az', 'code', 7, 'Lüğət (dict) sintaksisi', '{"language":"python","filename":"dict_sintaksis.py","code":"bal = {\"Aysel\": 95, \"Murad\": 82}\nbal[\"Ləman\"] = 90\nbal[\"Murad\"] = 88\nprint(bal[\"Aysel\"])\nprint(bal.get(\"Orxan\", 0))\nfor ad, xal in bal.items():\n    print(f\"{ad}: {xal}\")","expected_output":"95\n0\nAysel: 95\nMurad: 88\nLəman: 90"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('ae7e181d-ddd2-4b85-8119-74f0ab0b8cbc', '39c6f156-3eb5-4564-84ec-a9c105720431', 'az', 'code', 8, 'Nümunə 1: yaratmaq, yeniləmək, in və get()', '{"language":"python","filename":"dict_esas.py","code":"menyu = {\"çay\": 2, \"qəhvə\": 4}\nmenyu[\"tort\"] = 6\nmenyu[\"çay\"] = 3\nprint(\"Çay:\", menyu[\"çay\"])\nprint(\"Tort varmı?\", \"tort\" in menyu)\nprint(\"Su qiyməti:\", menyu.get(\"su\", \"Menyuda yoxdur\"))","expected_output":"Çay: 3\nTort varmı? True\nSu qiyməti: Menyuda yoxdur"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('b3164519-a5dc-4193-8266-0b10f55e8d85', '39c6f156-3eb5-4564-84ec-a9c105720431', 'az', 'explanation', 9, 'Sətir-sətir izah və İcra addımları', '{"text":"Yeni `\"tort\"` açarı əlavə edirik, `\"çay\"` qiymətini 3-ə yeniləyirik və olmayan `\"su\"` açarını `.get()` ilə təhlükəsiz sorğulayırıq.","steps":[{"line":2,"note":"`\"tort\"` açarı lüğətdə yox idi — yeni cütlük kimi əlavə olundu."},{"line":3,"note":"`\"çay\"` açarı artıq var idi — köhnə `2` dəyəri `3` ilə əvəz olundu."},{"line":6,"note":"`\"su\"` açarı olmadığı üçün `menyu.get(...)` xəta vermir, `\"Menyuda yoxdur\"` qaytarır."}]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('7f4350a6-1311-43ee-8c84-de93c10aadd2', '39c6f156-3eb5-4564-84ec-a9c105720431', 'az', 'code', 10, 'Nümunə 2: items() ilə dövr və ən yüksək balı tapmaq', '{"language":"python","filename":"dict_items.py","code":"ballar = {\"Aysel\": 88, \"Murad\": 95, \"Ləman\": 91}\nen_yaxsi_ad = \"\"\nen_yaxsi_bal = -1\nfor ad, bal in ballar.items():\n    if bal > en_yaxsi_bal:\n        en_yaxsi_bal = bal\n        en_yaxsi_ad = ad\nprint(f\"Birinci: {en_yaxsi_ad} ({en_yaxsi_bal})\")","expected_output":"Birinci: Murad (95)"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('1a56f465-5ef6-45c2-8989-1bf55f061e1d', '39c6f156-3eb5-4564-84ec-a9c105720431', 'az', 'explanation', 11, 'Sətir-sətir izah və İcra addımları', '{"text":"`ballar.items()` hər təkrarda `(ad, bal)` cütlüyünü verir; həm ən böyük balı, həm də həmin balın sahibini yadda saxlayırıq.","steps":[{"line":4,"note":"1-ci təkrar: `ad=\"Aysel\"`, `bal=88` → `en_yaxsi_bal=88`, `en_yaxsi_ad=\"Aysel\"`."},{"line":5,"note":"2-ci təkrar: `ad=\"Murad\"`, `bal=95 > 88` → `en_yaxsi_bal=95`, `en_yaxsi_ad=\"Murad\"`."},{"line":6,"note":"3-cü təkrar: `91 > 95` yalandır, qalib Murad qalır."}]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('d4df816e-d87c-4638-80bd-564ec53e022a', '39c6f156-3eb5-4564-84ec-a9c105720431', 'az', 'code', 12, 'Nümunə 3: söz tezliyi sayğacı (get şablonu)', '{"language":"python","filename":"dict_tezlik.py","code":"sozler = \"alma nar alma armud alma nar\".split()\nsay = {}\nfor s in sozler:\n    say[s] = say.get(s, 0) + 1\nfor mehsul, eded in say.items():\n    print(f\"{mehsul}: {eded}\")","expected_output":"alma: 3\nnar: 2\narmud: 1"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('23721df6-36df-4058-871c-58ae94325666', '39c6f156-3eb5-4564-84ec-a9c105720431', 'az', 'explanation', 13, 'Sətir-sətir izah və İcra addımları', '{"text":"Bu 4 sətirlik şablon real proqramlaşdırmada ən çox işlədilən lüğət texnikasıdır.","steps":[{"line":2,"note":"`say = {}` boş lüğət yaradır."},{"line":4,"note":"İlk `\"alma\"` gələndə `say.get(\"alma\", 0)` 0 verir, `0 + 1 = 1` yazılır. İkinci `\"alma\"` gələndə `get` 1 verir, `1 + 1 = 2` olur."},{"line":5,"note":"Daxil edilmə sırası ilə hər söz və onun sayı çap olunur."}]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('77f40edc-d920-4af6-8add-7b06c873405a', '39c6f156-3eb5-4564-84ec-a9c105720431', 'az', 'warning', 14, 'Xəta 1: olmayan açarı birbaşa d[acar] ilə oxumaq (KeyError)', '{"text":"Lüğətdə olmayan açara `[]` ilə müraciət etdikdə proqram dayanır.","common_mistake":"d = {\"a\": 1}\nprint(d[\"b\"])","why_it_happens":"`\"b\"` açarı `d` lüğətində yoxdur və Python `KeyError: ''b''` verir. Əmin deyilsənsə `d.get(\"b\", 0)` və ya `if \"b\" in d:` işlət.","corrected_code":"d = {\"a\": 1}\nprint(d.get(\"b\", 0))","expected_error":"KeyError"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('b196ba8b-7010-4955-83b1-5fc3f3b68c33', '39c6f156-3eb5-4564-84ec-a9c105720431', 'az', 'warning', 15, 'Xəta 2: in operatorunun dəyərləri yoxladığını sanmaq', '{"text":"`x in d` yalnız açarları yoxlayır, dəyərləri yox.","common_mistake":"qiymet = {\"çay\": 2}\nif 2 in qiymet:\n    print(\"Tapıldı\")\nelse:\n    print(\"Tapılmadı\")","why_it_happens":"`2` burada açar deyil, dəyərdir (`\"çay\"` açarının dəyəri). `2 in qiymet` açarlar arasında `2` axtardığı üçün `False` verir. Dəyərlər arasında axtarmaq üçün `2 in qiymet.values()` yazılır.","corrected_code":"qiymet = {\"çay\": 2}\nif 2 in qiymet.values():\n    print(\"Tapıldı\")"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('f5ccdd7f-6530-4b56-8cb9-ae2a2031b035', '39c6f156-3eb5-4564-84ec-a9c105720431', 'az', 'exercise', 16, 'Praktik Tapşırıq: Valyuta məzənnə sorğusu', '{"display_mode":"inline"}'::jsonb, '160101e2-a855-4203-8e22-3d698d2d826e', NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('978360a1-da96-48f8-8921-9c0d05be8aae', '39c6f156-3eb5-4564-84ec-a9c105720431', 'az', 'explanation', 17, 'Həll və izah: Valyuta məzənnə sorğusu', '{"text":"Əvvəlcə tapşırığı özün həll etməyə çalış. Ancaq ilişəndə və ya yoxlamaq istəyəndə aşağıdakı həllə bax.","language":"python","reveal_title":"Həlli və izahı göstər","reveal_code":"mez = {\"USD\": 1.7, \"EUR\": 1.85, \"TRY\": 0.05}\nkod = input().strip()\nprint(mez.get(kod, \"Tapılmadı\"))","reveal_explanation":"`mez.get(kod, \"Tapılmadı\")` açar mövcuddursa onun dəyərini (`1.7`), mövcud deyilsə ikinci arqumenti (`\"Tapılmadı\"`) qaytarır.","verify_stdin":"USD"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('0c65c761-8379-465d-8928-af0e7a88d526', '39c6f156-3eb5-4564-84ec-a9c105720431', 'az', 'exercise', 18, 'Praktik Tapşırıq: Söz tezliyi sayğacı', '{"display_mode":"inline"}'::jsonb, 'f3a93f8e-7545-4849-87c2-6df427ec3cb1', NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('f12d5590-d9c8-4473-8f14-f8c116ce37c5', '39c6f156-3eb5-4564-84ec-a9c105720431', 'az', 'explanation', 19, 'Həll və izah: Söz tezliyi sayğacı', '{"text":"Əvvəlcə tapşırığı özün həll etməyə çalış. Ancaq ilişəndə və ya yoxlamaq istəyəndə aşağıdakı həllə bax.","language":"python","reveal_title":"Həlli və izahı göstər","reveal_code":"sozler = input().split()\nsay = {}\nfor s in sozler:\n    say[s] = say.get(s, 0) + 1\nfor s, eded in say.items():\n    print(f\"{s}: {eded}\")","reveal_explanation":"Python 3.7+ lüğətdə açarların əlavə olunma sırasını qoruyur. `say[s] = say.get(s, 0) + 1` hər sözün sayını artırır, `say.items()` isə onları cütlük kimi çap edir.","verify_stdin":"a b a c b a"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('13b9804b-530f-4d57-86d4-04a43608ece1', '39c6f156-3eb5-4564-84ec-a9c105720431', 'az', 'exercise', 20, 'Praktik Tapşırıq: Mağaza sifarişinin ümumi məbləği', '{"display_mode":"inline"}'::jsonb, '019b6f85-7a92-4b5c-8d26-c4bdd6931a20', NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('c833af82-0635-42a0-8eea-6bf6281cfb1c', '39c6f156-3eb5-4564-84ec-a9c105720431', 'az', 'explanation', 21, 'Həll və izah: Mağaza sifarişinin ümumi məbləği', '{"text":"Əvvəlcə tapşırığı özün həll etməyə çalış. Ancaq ilişəndə və ya yoxlamaq istəyəndə aşağıdakı həllə bax.","language":"python","reveal_title":"Həlli və izahı göstər","reveal_code":"qiymet = {\"alma\": 2, \"çörək\": 1, \"pendir\": 6, \"süd\": 3}\nn = int(input())\ncem = 0\nfor i in range(n):\n    h = input().split()\n    ad = h[0]\n    miqdar = int(h[1])\n    cem = cem + qiymet.get(ad, 0) * miqdar\nprint(cem)","reveal_explanation":"Hər sətir `.split()` ilə məhsul adına (`h[0]`) və miqdara (`int(h[1])`) bölünür. `qiymet.get(ad, 0)` məhsul cədvəldə yoxdursa `0` qaytarır, ona görə `0 * miqdar = 0` olur və xəta çıxmır.","verify_stdin":"2\nalma 3\npendir 1"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('9dacf5a4-9f82-4a98-86f5-f5c557dcb38c', '39c6f156-3eb5-4564-84ec-a9c105720431', 'az', 'explanation', 22, 'Çətinlik: Ən çox təkrarlanan sözü tap', '{"text":"İstifadəçi bir sətirdə boşluqla ayrılmış sözlər daxil edir. Lüğətlə hər sözün sayını hesabla, sonra ən çox təkrarlanan sözü və onun sayını `<söz> <say>` formatında çap et (bərabərlik olarsa ilk rast gəlinəni saxla).","language":"python","reveal_title":"Əvvəlcə özün cəhd et — Nümunə həlli və izahı göstər","reveal_code":"sozler = input().split()\nsay = {}\nfor s in sozler:\n    say[s] = say.get(s, 0) + 1\nlider_soz = \"\"\nlider_say = 0\nfor s, eded in say.items():\n    if eded > lider_say:\n        lider_say = eded\n        lider_soz = s\nprint(lider_soz, lider_say)","verify_stdin":"nar alma nar armud nar alma","reveal_explanation":"1-ci dövr tezlik lüğətini qurur (`{\"nar\": 3, \"alma\": 2, \"armud\": 1}`). 2-ci dövr `.items()` üzərində gəzərək `eded > lider_say` şərti ilə maksimum dəyəri və onun açarını tapır."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('b99d520f-8fd4-4ed3-8de3-729cab4a0e5c', '39c6f156-3eb5-4564-84ec-a9c105720431', 'az', 'quiz', 23, 'Dərs 5.4 üzrə qısa test', '{"display_mode":"inline"}'::jsonb, NULL, '77ddfb04-19b6-49d9-894e-dbf7ebdaecfa', true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('98658a0b-fb90-4f82-8376-728a8115e0ec', '39c6f156-3eb5-4564-84ec-a9c105720431', 'az', 'summary', 24, 'Dərsin Xülasəsi', '{"key_takeaways":["Lüğət `{açar: dəyər}` cütlükləri saxlayır; açarlar unikal və dəyişməz olur.","`d.get(acar, default)` mövcud olmayan açarda `KeyError` əvəzinə `default` dəyəri qaytarır.","`d[x] = d.get(x, 0) + 1` tezlik sayğacı qurmağın standart yoludur.","`for k, v in d.items():` bütün açar və dəyərləri birlikdə gəzir."],"completion_criteria":["Açar vasitəsilə lüğətdə məlumat saxlaya, oxuya və yeniləyə bilirəm","`get()` ilə `KeyError`-dan qoruna bilirəm","İstənilən siyahı və ya mətn üçün tezlik sayğacı qura bilirəm"],"next_step_hint":"Real tətbiqlərdə tək bir lüğət və ya tək bir siyahı nadir hallarda kifayət edir: məsələn, hər tələbə bir lüğətdir (`{\"ad\": \"Aysel\", \"ballar\": [90, 85]}`), bütün sinif isə bu lüğətlərdən ibarət siyahıdır. Modul 5-in son dərsində İç-içə Məlumat Strukturlarını və Sinif Jurnalı layihəsini işləyəcəyik."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('777e1601-4c74-44e1-856e-5e6c91bc7b2e', 'f06ee23c-d08c-44c6-86c0-ebb560b4c723', 'az', 'paragraph', 1, 'Niyə bu mövzunu öyrənirik?', '{"text":"İnternetdə gördüyün hər məhsul kataloqu, tələbə bazası və ya JSON cavabı iç-içə qurulub: bir siyahının içində onlarla obyekt (lüğət), hər lüğətin içində isə siyahılar var. Bu strukturları oxuyub-emal etməyi öyrəndikdə artıq real verilənlərlə işləyə bilirsən.","objectives":["Lüğətlərdən ibarət siyahı (`[{\"ad\": \"Aysel\", \"bal\": 95}, ...]`) qurmaq və dövrlə gəzmək","Dəyəri siyahı olan lüğət (`{\"Aysel\": [80, 90, 100]}`) qurmaq və yeni element `append()` etmək","Zəncirvari müraciəti (`sinif[0][\"ballar\"][1]`) soldan sağa addım-addım oxumaq","Modul 5 layihəsində tələbə qeydlərini qəbul edib statistika və lideri hesablamaq"],"prerequisites":["Dərs 5.1–5.4: `list`, `tuple`, `set`, `dict` və iç-içə dövrlər"]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('870f2c12-2335-4a7e-8fad-383b0c1a1072', 'f06ee23c-d08c-44c6-86c0-ebb560b4c723', 'az', 'heading', 2, NULL, '{"level":2,"text":"İç-içə struktur: qutunun içində qutu"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('db331b99-738c-4435-85d7-d31495b16ac0', 'f06ee23c-d08c-44c6-86c0-ebb560b4c723', 'az', 'paragraph', 3, NULL, '{"text":"Siyahının elementi başqa bir siyahı və ya lüğət ola bilər. Lüğətin dəyəri də siyahı və ya başqa bir lüğət ola bilər.\n\n**İki ən məşhur qəlib:**\n1) **Lüğətlər siyahısı (cədvəl kimi):** `telebeler = [{\"ad\": \"Aysel\", \"bal\": 95}, {\"ad\": \"Murad\", \"bal\": 82}]`.\n2) **Siyahılar lüğəti (qruplaşdırma kimi):** `jurnal = {\"Aysel\": [90, 100], \"Murad\": [75, 85]}`.\n\nZəncirvari müraciət `telebeler[0][\"ad\"]` soldan sağa oxunur: əvvəl `telebeler[0]` 0-cı lüğəti (`{\"ad\": \"Aysel\", \"bal\": 95}`) verir, sonra `[\"ad\"]` həmin lüğətdən `\"Aysel\"` dəyərini götürür."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('8b457992-39f3-48e9-8ad0-bfc2d4588ae4', 'f06ee23c-d08c-44c6-86c0-ebb560b4c723', 'az', 'example', 4, 'Analogiya: məktəb şkafı → qovluq → vərəqlər', '{"scenario":"Şkafda nömrələnmiş rəflər var (siyahı). Hər rəfdə üzərində etiketlər (\"ad\", \"qiymətlər\") olan tələbə qovluğu (lüğət) durur. \"Qiymətlər\" cibinin içində isə imtahan ballarının siyahısı var.","language":"python","walkthrough":"Python-da `a[0][\"ballar\"][2]` yazdıqda hər `[...]` bir pillə içəri girir: `list` → `dict` → `list` → `int`. Hansı pillədə hansı növ olduğunu bilsən, heç vaxt çaşmazsan."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('2fa8de70-7657-4596-8965-9d76343d186c', 'f06ee23c-d08c-44c6-86c0-ebb560b4c723', 'az', 'heading', 5, NULL, '{"level":2,"text":"Texniki izah: zəncirvari müraciət və qruplaşdırma şablonu"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('6ccf8fa6-c75e-4a81-81a3-38727d4cc17a', 'f06ee23c-d08c-44c6-86c0-ebb560b4c723', 'az', 'paragraph', 6, NULL, '{"text":"1) **Lüğətlər siyahısını gəzmək:** `for t in telebeler:` yazdıqda `t` hər təkrarda bir lüğət olur (`t[\"ad\"]`, `t[\"bal\"]`).\n2) **Lüğətin içindəki siyahıya əlavə etmək:** əgər `jurnal` lüğətində `\"Aysel\"` açarı hələ yoxdursa, əvvəl `if ad not in jurnal: jurnal[ad] = []` ilə boş siyahı yaradırıq, sonra `jurnal[ad].append(bal)` çağırırıq.\n3) **Modul 5 Layihəsi (Sinif Jurnalı):** N sətirdə `<ad> <bal>` qeydləri gəlir (eyni tələbənin bir neçə balı ola bilər!). Hər tələbənin ballarını lüğətdəki siyahıya yığırıq, sonra hər tələbənin orta balını və ən yüksək orta bala sahib tələbəni tapırıq."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('a922b840-33d7-4cc3-8a9a-72ed2adadfa6', 'f06ee23c-d08c-44c6-86c0-ebb560b4c723', 'az', 'code', 7, 'İç-içə struktura zəncirvari müraciət', '{"language":"python","filename":"nested_data_sintaksis.py","code":"sinif = [\n    {\"ad\": \"Aysel\", \"ballar\": [90, 100]},\n    {\"ad\": \"Murad\", \"ballar\": [70, 80]},\n]\nprint(sinif[0][\"ad\"])\nprint(sinif[1][\"ballar\"][0])","expected_output":"Aysel\n70"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('78b22451-309b-4cca-8bf9-87f09d8f71eb', 'f06ee23c-d08c-44c6-86c0-ebb560b4c723', 'az', 'code', 8, 'Nümunə 1: lüğətlər siyahısı (məhsul kataloqu)', '{"language":"python","filename":"kataloq.py","code":"mehsullar = [\n    {\"ad\": \"Kitab\", \"qiymet\": 12, \"stok\": 5},\n    {\"ad\": \"Qələm\", \"qiymet\": 2, \"stok\": 0},\n    {\"ad\": \"Dəftər\", \"qiymet\": 4, \"stok\": 10},\n]\numumi_deyer = 0\nfor m in mehsullar:\n    if m[\"stok\"] > 0:\n        print(f\"Stokda var: {m[''ad'']}\")\n        umumi_deyer = umumi_deyer + m[\"qiymet\"] * m[\"stok\"]\nprint(\"Anbar dəyəri:\", umumi_deyer)","expected_output":"Stokda var: Kitab\nStokda var: Dəftər\nAnbar dəyəri: 100"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('34bc9e5b-3c32-4d6e-8b85-5d39e7faa8f5', 'f06ee23c-d08c-44c6-86c0-ebb560b4c723', 'az', 'explanation', 9, 'Sətir-sətir izah və İcra addımları', '{"text":"Hər `m` bir məhsul lüğətidir; `m[\"stok\"] > 0` olanları seçib anbardakı ümumi dəyəri hesablayırıq.","steps":[{"line":7,"note":"1-ci təkrar: Kitab (`stok=5 > 0`), `12 * 5 = 60` əlavə olunur."},{"line":8,"note":"2-ci təkrar: Qələm (`stok=0`), `if` şərti yalandır, ötürülür."},{"line":10,"note":"3-cü təkrar: Dəftər (`4 * 10 = 40`), cəm `60 + 40 = 100` olur."}]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('55539fc2-23b8-4eb7-8f46-fb1d7949d5b0', 'f06ee23c-d08c-44c6-86c0-ebb560b4c723', 'az', 'code', 10, 'Nümunə 2: siyahılar lüğəti (tələbə ballarını qruplaşdırmaq)', '{"language":"python","filename":"jurnal_qrup.py","code":"qeydler = [(\"Aysel\", 90), (\"Murad\", 80), (\"Aysel\", 100)]\njurnal = {}\nfor ad, bal in qeydler:\n    if ad not in jurnal:\n        jurnal[ad] = []\n    jurnal[ad].append(bal)\nfor ad, ballar in jurnal.items():\n    orta = sum(ballar) / len(ballar)\n    print(f\"{ad}: {ballar} -> orta {orta}\")","expected_output":"Aysel: [90, 100] -> orta 95.0\nMurad: [80] -> orta 80.0"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('d59394f2-30e0-46f6-825c-547c4692b726', 'f06ee23c-d08c-44c6-86c0-ebb560b4c723', 'az', 'explanation', 11, 'Sətir-sətir izah və İcra addımları', '{"text":"Aysel iki dəfə gəldiyi üçün onun bütün balları `jurnal[\"Aysel\"]` siyahısına yığılır.","steps":[{"line":4,"note":"`\"Aysel\"` ilk dəfə gələndə `jurnal[\"Aysel\"] = []` boş siyahısı yaradılır, sonra `90` append edilir."},{"line":6,"note":"`\"Aysel\"` ikinci dəfə gələndə açar artıq var; mövcud siyahıya `100` append edilir (`[90, 100]`)."},{"line":8,"note":"Hər tələbə üçün `sum(ballar) / len(ballar)` ilə orta bal hesablanır."}]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('4ef5ed90-4407-4a59-8c2c-b2a4c7183388', 'f06ee23c-d08c-44c6-86c0-ebb560b4c723', 'az', 'warning', 12, 'Xəta 1: siyahıya açarla, lüğətə sıra indeksi ilə müraciət etmək', '{"text":"Xarici struktur siyahı olduğu halda `sinif[\"ad\"]` yazmaq (`TypeError: list indices must be integers`).","common_mistake":"sinif = [{\"ad\": \"Aysel\"}]\nprint(sinif[\"ad\"])","why_it_happens":"`sinif` lüğət deyil, siyahıdır! Əvvəl siyahının neçənci elementi olduğunu (`sinif[0]`) göstərməli, sonra həmin lüğətin `\"ad\"` açarına müraciət etməlisən.","corrected_code":"sinif = [{\"ad\": \"Aysel\"}]\nprint(sinif[0][\"ad\"])","expected_error":"TypeError"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('e48f09b7-04a2-4000-8bfe-331c90925ff8', 'f06ee23c-d08c-44c6-86c0-ebb560b4c723', 'az', 'warning', 13, 'Xəta 2: lüğətdə siyahı yaratmadan append() çağırmaq (KeyError)', '{"text":"Açar hələ lüğətdə yox ikən `jurnal[ad].append(bal)` yazmaq.","common_mistake":"jurnal = {}\njurnal[\"Aysel\"].append(90)","why_it_happens":"`jurnal[\"Aysel\"]` əvvəlcə mövcud olan dəyəri oxumağa çalışır. Açar olmadığı üçün `KeyError` verir. Əvvəl `if ad not in jurnal: jurnal[ad] = []` yazılmalıdır.","corrected_code":"jurnal = {}\nif \"Aysel\" not in jurnal:\n    jurnal[\"Aysel\"] = []\njurnal[\"Aysel\"].append(90)\nprint(jurnal)","expected_error":"KeyError"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('1bb8d483-6a19-48dc-8e8c-4b9260785623', 'f06ee23c-d08c-44c6-86c0-ebb560b4c723', 'az', 'exercise', 14, 'Praktik Tapşırıq: 2x2 cədvəlin (matrisin) bütün ədədlərinin cəmi', '{"display_mode":"inline"}'::jsonb, 'd3d0c7e7-dd72-42dc-8704-aa84be1b8354', NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('fc62daeb-9655-421d-877e-8666e82b5847', 'f06ee23c-d08c-44c6-86c0-ebb560b4c723', 'az', 'explanation', 15, 'Həll və izah: 2x2 cədvəlin (matrisin) bütün ədədlərinin cəmi', '{"text":"Əvvəlcə tapşırığı özün həll etməyə çalış. Ancaq ilişəndə və ya yoxlamaq istəyəndə aşağıdakı həllə bax.","language":"python","reveal_title":"Həlli və izahı göstər","reveal_code":"matris = []\nfor i in range(2):\n    h = input().split()\n    matris.append([int(h[0]), int(h[1])])\ncem = 0\nfor setir in matris:\n    for x in setir:\n        cem = cem + x\nprint(cem)","reveal_explanation":"`matris` iki alt-siyahıdan ibarətdir. İç-içə `for` dövrü əvvəl hər sətri, sonra sətrin içindəki hər ədədi gəzib `cem`-ə toplayır.","verify_stdin":"1 2\n3 4"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('b431273b-3078-4c0b-8f3a-5d7716255420', 'f06ee23c-d08c-44c6-86c0-ebb560b4c723', 'az', 'exercise', 16, 'Praktik Tapşırıq: Modul 5 Layihəsi: Sinif Jurnalı və Əlaçı Tələbə', '{"display_mode":"inline"}'::jsonb, '4f32e79b-89bb-47fe-87a5-2e93e74d1958', NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('b2b559f4-3fd8-4003-8a53-7eb16b1caf9d', 'f06ee23c-d08c-44c6-86c0-ebb560b4c723', 'az', 'explanation', 17, 'Həll və izah: Modul 5 Layihəsi: Sinif Jurnalı və Əlaçı Tələbə', '{"text":"Əvvəlcə tapşırığı özün həll etməyə çalış. Ancaq ilişəndə və ya yoxlamaq istəyəndə aşağıdakı həllə bax.","language":"python","reveal_title":"Həlli və izahı göstər","reveal_code":"n = int(input())\njurnal = {}\nfor i in range(n):\n    h = input().split()\n    ad = h[0]\n    bal = int(h[1])\n    if ad not in jurnal:\n        jurnal[ad] = []\n    jurnal[ad].append(bal)\nlider_ad = \"\"\nlider_orta = -1.0\nfor ad, ballar in jurnal.items():\n    orta = round(sum(ballar) / len(ballar), 1)\n    print(f\"{ad}: {orta}\")\n    if orta > lider_orta:\n        lider_orta = orta\n        lider_ad = ad\nprint(f\"Lider: {lider_ad}\")","reveal_explanation":"1-ci dövr `if ad not in jurnal: jurnal[ad] = []` şablonu ilə hər tələbənin ballarını öz siyahısına yığır. 2-ci dövr `jurnal.items()` ilə hər tələbənin ortalamasını `round(..., 1)` ilə hesablayıb çap edir və eyni anda `orta > lider_orta` müqayisəsi ilə lideri müəyyənləşdirir.","verify_stdin":"3\nAysel 90\nMurad 80\nAysel 100"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('ef15656c-aa85-4b40-89c6-650a7b88be84', 'f06ee23c-d08c-44c6-86c0-ebb560b4c723', 'az', 'explanation', 18, 'Çətinlik: Şəhərlərə görə tələbələri qruplaşdır', '{"text":"Əvvəl N, sonra N sətirdə `<ad> <şəhər>` verilir. Hər şəhərdə hansı tələbələrin yaşadığını lüğətdəki siyahılara yığ və hər şəhəri `<şəhər>: <ad1>, <ad2>` formatında çap et (`\", \".join(adlar)` işlət).","language":"python","reveal_title":"Əvvəlcə özün cəhd et — Nümunə həlli və izahı göstər","reveal_code":"n = int(input())\nseherler = {}\nfor i in range(n):\n    ad, seher = input().split()\n    if seher not in seherler:\n        seherler[seher] = []\n    seherler[seher].append(ad)\nfor seher, adlar in seherler.items():\n    print(f\"{seher}: {'', ''.join(adlar)}\")","verify_stdin":"3\nAysel Bakı\nMurad Gəncə\nLəman Bakı","reveal_explanation":"Açar şəhər adı, dəyər isə həmin şəhərdəki tələbələrin ad siyahısıdır. Sonda `\", \".join(adlar)` siyahını vergül və boşluqla birləşdirir."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('b3532678-fbb5-46c9-8d59-f93db327e2cb', 'f06ee23c-d08c-44c6-86c0-ebb560b4c723', 'az', 'quiz', 19, 'Dərs 5.5 üzrə qısa test', '{"display_mode":"inline"}'::jsonb, NULL, '7e5906c1-491e-4df8-810a-7dc754d0bd03', true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('e90eaf57-6bc8-44f0-87f0-ca94ca575568', 'f06ee23c-d08c-44c6-86c0-ebb560b4c723', 'az', 'summary', 20, 'Dərsin Xülasəsi', '{"key_takeaways":["Lüğətlər siyahısı (`[{\"ad\": ...}, ...]`) cədvəl sətirlərini, siyahılar lüğəti (`{\"Bakı\": [...]}`) isə qruplaşdırmanı təmsil edir.","Zəncirvari müraciət (`a[0][\"k\"][1]`) həmişə soldan sağa addım-addım oxunur.","Lüğətin içindəki siyahıya `append()` etməzdən əvvəl açarın mövcudluğunu yoxlayıb `[]` ilə başlat."],"completion_criteria":["İstənilən iç-içə siyahı/lüğət strukturunda lazımi elementə zəncirvari müraciət edə bilirəm","Sinif Jurnalı layihəsini müstəqil şəkildə qurub testlərdən keçirə bilirəm","Modul 5-in 4 əsas kolleksiyasını (`list`, `tuple`, `set`, `dict`) birlikdə işlədə bilirəm"],"next_step_hint":"Təbriklər, Modul 5 tamamlandı! Kodlarımız böyüdükcə eyni hesablamaları təkrar-təkrar yazmamaq və proqramı səliqəli müstəqil hissələrə bölmək lazım gəlir. Növbəti modulda (Modul 6) öz **Funksiyalarımızı (`def`, `return`)** yaratmağı öyrənəcəyik."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('c4932b24-09c9-44d1-8332-ff2937f021f1', 'a736ad27-b438-4985-811f-c907175a9c53', 'az', 'paragraph', 1, 'Niyə bu mövzunu öyrənirik?', '{"text":"İndiyə qədər `print()`, `len()`, `sum()`, `int()` kimi hazır funksiyaları işlətdik. Bəs öz proqramında eyni hesablamanı (məsələn, vergi və ya endirim düsturunu) 10 fərqli yerdə yazmalı olsan? Həmin 5 sətri 10 dəfə kopyalamaq əvəzinə ona bir ad verib **funksiya** yaradırsan və lazım olan hər yerdə tək sətirlə çağırırsan!","objectives":["`def ad(parametr):` ilə funksiya təyin etmək və `ad(arqument)` ilə çağırmaq","Funksiyanı təyin etməklə çağırmaq arasındakı icra sırasını izah etmək","`return` ilə funksiyadan nəticə qaytarmaq və onu dəyişəndə saxlamaq","`print()` (ekrana göstərmək) ilə `return` (dəyəri geri qaytarmaq) fərqini dəqiq ayırmaq","`return` icra olunan kimi funksiyanın dərhal dayandığını bilmək"],"prerequisites":["Dərs 1.2–2.2: hazır funksiyaların (`print`, `len`, `int`) çağırılması","Dərs 4.1–5.5: dövrlər və kolleksiyalar"]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('16e548bc-4deb-4e33-850c-66f7595f66c0', 'a736ad27-b438-4985-811f-c907175a9c53', 'az', 'heading', 2, NULL, '{"level":2,"text":"Funksiya nədir və return niyə print() deyil?"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('36a29d78-2a3a-4edf-8d2d-ea41af6ab72b', 'a736ad27-b438-4985-811f-c907175a9c53', 'az', 'paragraph', 3, NULL, '{"text":"**Funksiya** — adı olan, təkrar istifadə edilə bilən kiçik kod blokudur. `def` (\"define\" — təyin et) açar sözü ilə yaradılır:\n```python\ndef kvadrat(x):\n    return x * x\n```\nBurada `x` funksiyanın qəbul etdiyi **parametr** (giriş qutusu), `return` isə funksiyanın hesablayıb çağırıldığı yerə geri göndərdiyi **nəticədir**.\n\n**Ən vacib qayda (`print` vs `return`):**\n- `print()` dəyəri yalnız ekrana yazır, amma proqramın içində heç nə qaytarmır (`None` qaytarır). Ekrana yazılan rəqəmi sonradan `2`-yə vura bilməzsən!\n- `return` isə dəyəri funksiyanı çağıran sətrə təhvil verir ki, onu dəyişəndə saxlayıb (`cavab = kvadrat(5)`) başqa hesablamalarda işlədə biləsən."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('de769380-d907-446d-8391-ed77cfed0e37', 'a736ad27-b438-4985-811f-c907175a9c53', 'az', 'example', 4, 'Analogiya: şirəçəkən maşın (giriş → emal → çıxış)', '{"scenario":"Şirəçəkən maşına yuxarıdan portağal atırsan (parametr). Maşın içəridə onu sıxır (funksiyanın bədəni) və aşağıdakı stəkana şirəni tökür (`return`). Əgər maşın şirəni stəkana tökmək əvəzinə sadəcə ekranda şirənin şəklini göstərsəydi (`print`), sən o şirəni içə və ya başqa kokteylə qata bilməzdin!","language":"python","walkthrough":"Texniki fakt: içində `return` olmayan (və ya boş `return` olan) hər bir Python funksiyası avtomatik olaraq `None` (\"heç nə\") qaytarır."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('d04982fe-21ed-4a2c-8c71-1f2b8650e729', 'a736ad27-b438-4985-811f-c907175a9c53', 'az', 'heading', 5, NULL, '{"level":2,"text":"Texniki izah: təyin etmə, çağırma və erkən return"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('2b724b27-2d49-43c4-8dde-a3aff8a78fac', 'a736ad27-b438-4985-811f-c907175a9c53', 'az', 'paragraph', 6, NULL, '{"text":"1) Python `def ...:` blokunu oxuyanda içəridəki sətirləri **icra etmir** — sadəcə funksiyanı yaddaşda qeydə alır. İçəridəki kod yalnız funksiya **çağırılanda** (`kvadrat(5)`) işləyir.\n2) Funksiya çağırılmazdan əvvəl (yuxarıdakı sətirlərdə) `def` ilə təyin edilmiş olmalıdır; əks halda `NameError` baş verir.\n3) `return` həm nəticəni qaytarır, həm də funksiyanın icrasını **həmin andaca bitirir** (eynilə dövrdəki `break` kimi). `return`-dən aşağıda qalan sətirlər işləmir."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('6dcd4a4b-fb2c-4234-8e66-c97c3e9b6700', 'a736ad27-b438-4985-811f-c907175a9c53', 'az', 'code', 7, 'Funksiya təyini və çağırışı', '{"language":"python","filename":"func_sintaksis.py","code":"def topla(a, b):\n    cem = a + b\n    return cem\n\nnetice = topla(3, 5)\nprint(\"Nəticə:\", netice)\nprint(\"İki qatı:\", topla(10, 20) * 2)","expected_output":"Nəticə: 8\nİki qatı: 60"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('fbed7024-9ad0-4e22-8796-15b19238dfc4', 'a736ad27-b438-4985-811f-c907175a9c53', 'az', 'code', 8, 'Nümunə 1: return və print() fərqi', '{"language":"python","filename":"return_vs_print.py","code":"def yalnız_cap_et(x):\n    print(\"İçəridə print:\", x * 2)\n\ndef geri_qaytar(x):\n    return x * 2\n\na = yalnız_cap_et(5)\nb = geri_qaytar(5)\nprint(\"a dəyəri:\", a)\nprint(\"b dəyəri:\", b, \"b + 1:\", b + 1)","expected_output":"İçəridə print: 10\na dəyəri: None\nb dəyəri: 10 b + 1: 11"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('505c7fb1-fbc1-4201-8c66-543b35987e29', 'a736ad27-b438-4985-811f-c907175a9c53', 'az', 'explanation', 9, 'Sətir-sətir izah və İcra addımları', '{"text":"Birinci funksiya `return` etmədiyi üçün `a` dəyişəninə `None` düşür; ikinci funksiya isə `10` qaytarır.","steps":[{"line":7,"note":"`yalnız_cap_et(5)` ekrana `10` yazır, amma `return` olmadığı üçün `a = None` olur."},{"line":8,"note":"`geri_qaytar(5)` ekrana heç nə yazmır, `10` dəyərini `b` dəyişəninə qaytarır."},{"line":10,"note":"`b` əsl ədəd (`10`) olduğu üçün üzərinə `1` gələ bilirik (`11`)."}]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('f399c502-b9ab-4910-8683-bf760a5d818a', 'a736ad27-b438-4985-811f-c907175a9c53', 'az', 'code', 10, 'Nümunə 2: şərtlə erkən return', '{"language":"python","filename":"erken_return.py","code":"def qiymet_herfi(bal):\n    if bal >= 90:\n        return \"A\"\n    if bal >= 70:\n        return \"B\"\n    return \"C\"\n\nprint(qiymet_herfi(95))\nprint(qiymet_herfi(75))\nprint(qiymet_herfi(50))","expected_output":"A\nB\nC"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('4078e22d-1de4-4594-82dd-7961e02153b2', 'a736ad27-b438-4985-811f-c907175a9c53', 'az', 'explanation', 11, 'Sətir-sətir izah və İcra addımları', '{"text":"`return` funksiyanı dərhal dayandırdığı üçün `bal >= 90` doğru olduqda aşağıdakı sətirlərə heç baxılmır.","steps":[{"line":3,"note":"`qiymet_herfi(95)`: `95 >= 90` doğrudur → `\"A\"` qaytarılır və funksiya həmin anda bitir."},{"line":5,"note":"`qiymet_herfi(75)`: 1-ci şərt yalan, 2-ci doğrudur → `\"B\"` qaytarılır."},{"line":6,"note":"`qiymet_herfi(50)`: hər iki şərt yalandır, sonuncu `return \"C\"` işləyir."}]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('634cf32d-85fc-49d3-839b-405b3f772930', 'a736ad27-b438-4985-811f-c907175a9c53', 'az', 'code', 12, 'Nümunə 3: siyahı qəbul edən funksiya', '{"language":"python","filename":"siyahi_funksiyasi.py","code":"def musbetlerin_cemi(siyahi):\n    cem = 0\n    for x in siyahi:\n        if x > 0:\n            cem = cem + x\n    return cem\n\nprint(musbetlerin_cemi([10, -5, 20, -3]))\nprint(musbetlerin_cemi([-1, -2]))","expected_output":"30\n0"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('7f15eba5-a8d9-4816-8b5a-acd4ce50ae11', 'a736ad27-b438-4985-811f-c907175a9c53', 'az', 'explanation', 13, 'Sətir-sətir izah və İcra addımları', '{"text":"Eyni funksiyanı istənilən siyahı üçün dəfələrlə çağıra bilirik.","steps":[{"line":1,"note":"`siyahi` parametri funksiyaya ötürülən siyahını qəbul edir."},{"line":6,"note":"Vacib: `return cem` dövrdən SONRA (4 boşluqla) yazılıb ki, bütün elementlər toplanandan sonra qayıtsın."}]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('6df50aac-7db6-4943-827e-94ef5a9eb760', 'a736ad27-b438-4985-811f-c907175a9c53', 'az', 'warning', 14, 'Xəta 1: return-u dövrün içinə salmaq (erkən dayanma)', '{"text":"`return` dövrün içində qaldıqda funksiya elə 1-ci təkrarda dayanır və qalan elementləri yoxlamır!","common_mistake":"def cem_tap(siyahi):\n    cem = 0\n    for x in siyahi:\n        cem = cem + x\n        return cem\nprint(cem_tap([10, 20, 30]))","why_it_happens":"`return cem` 8 boşluq girinti ilə `for`-un içində yazılıb. 1-ci element (`10`) toplanan kimi `return` funksiyanı bitirir və `60` əvəzinə `10` çıxır.","corrected_code":"def cem_tap(siyahi):\n    cem = 0\n    for x in siyahi:\n        cem = cem + x\n    return cem\nprint(cem_tap([10, 20, 30]))"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('6d8d8cba-8461-48d6-8181-10d34ff0776c', 'a736ad27-b438-4985-811f-c907175a9c53', 'az', 'warning', 15, 'Xəta 2: funksiyanı təyin etməzdən əvvəl çağırmaq (NameError)', '{"text":"Python kodu yuxarıdan aşağı oxuyur; `def` çağırışdan əvvəl gəlməlidir.","common_mistake":"print(kvadrat(4))\ndef kvadrat(x):\n    return x * x","why_it_happens":"1-ci sətir icra olunanda Python hələ `def kvadrat` sətrinə çatmayıb və `NameError: name ''kvadrat'' is not defined` verir.","corrected_code":"def kvadrat(x):\n    return x * x\nprint(kvadrat(4))","expected_error":"NameError"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('fe43a70d-78c0-418e-8eba-01b95506e2cc', 'a736ad27-b438-4985-811f-c907175a9c53', 'az', 'exercise', 16, 'Praktik Tapşırıq: Düzbucaqlının sahəsi funksiyası', '{"display_mode":"inline"}'::jsonb, 'b2e93d23-4fc3-4469-8edc-8000c9557314', NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('04043af5-0d71-4549-8f54-e9ec389f0d7d', 'a736ad27-b438-4985-811f-c907175a9c53', 'az', 'explanation', 17, 'Həll və izah: Düzbucaqlının sahəsi funksiyası', '{"text":"Əvvəlcə tapşırığı özün həll etməyə çalış. Ancaq ilişəndə və ya yoxlamaq istəyəndə aşağıdakı həllə bax.","language":"python","reveal_title":"Həlli və izahı göstər","reveal_code":"def sahe(en, uzunluq):\n    return en * uzunluq\n\na = int(input())\nb = int(input())\nprint(sahe(a, b))","reveal_explanation":"`sahe` funksiyası `en * uzunluq` dəyərini `return` edir; aşağıda `print(sahe(a, b))` qaytarılan dəyəri çap edir.","verify_stdin":"4\n5"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('473b9f78-d814-48c7-85b7-6a86bbc28eb8', 'a736ad27-b438-4985-811f-c907175a9c53', 'az', 'exercise', 18, 'Praktik Tapşırıq: Cütdürmü? (bool qaytaran funksiya)', '{"display_mode":"inline"}'::jsonb, '1eb74d8f-2664-4b5f-8824-c8e569ec81ef', NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('ce50aabf-a2d0-4d8d-8ccf-9cf68ec147e4', 'a736ad27-b438-4985-811f-c907175a9c53', 'az', 'explanation', 19, 'Həll və izah: Cütdürmü? (bool qaytaran funksiya)', '{"text":"Əvvəlcə tapşırığı özün həll etməyə çalış. Ancaq ilişəndə və ya yoxlamaq istəyəndə aşağıdakı həllə bax.","language":"python","reveal_title":"Həlli və izahı göstər","reveal_code":"def cutdur(n):\n    return n % 2 == 0\n\nx = int(input())\nprint(cutdur(x))","reveal_explanation":"`n % 2 == 0` ifadəsinin nəticəsi artıq `True` və ya `False`-dur, ona görə birbaşa `return n % 2 == 0` yazmaq həm qısa, həm də aydın üsuldur.","verify_stdin":"8"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('177d9246-3e1b-47d6-8ef3-9fd729a3c4b1', 'a736ad27-b438-4985-811f-c907175a9c53', 'az', 'exercise', 20, 'Praktik Tapşırıq: Siyahıdakı cüt ədədlərin cəmi funksiyası', '{"display_mode":"inline"}'::jsonb, 'e7e960a5-e1f6-4270-8e2d-df4c2a91eea3', NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('e3ab61d2-8a05-4162-8cb1-6340ae5ae8af', 'a736ad27-b438-4985-811f-c907175a9c53', 'az', 'explanation', 21, 'Həll və izah: Siyahıdakı cüt ədədlərin cəmi funksiyası', '{"text":"Əvvəlcə tapşırığı özün həll etməyə çalış. Ancaq ilişəndə və ya yoxlamaq istəyəndə aşağıdakı həllə bax.","language":"python","reveal_title":"Həlli və izahı göstər","reveal_code":"def cut_cem(siyahi):\n    cem = 0\n    for x in siyahi:\n        if x % 2 == 0:\n            cem = cem + x\n    return cem\n\nededler = []\nfor h in input().split():\n    ededler.append(int(h))\nprint(cut_cem(ededler))","reveal_explanation":"`cut_cem` dövrdə `x % 2 == 0` şərtini ödəyən elementləri `cem`-ə toplayır və dövrdən SONRA `return cem` edir.","verify_stdin":"1 2 3 4 6"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('220f7e56-480e-49cb-872f-d747689a1f01', 'a736ad27-b438-4985-811f-c907175a9c53', 'az', 'explanation', 22, 'Çətinlik: Palindrom söz yoxlayıcısı funksiyası', '{"text":"`palindromdur(soz)` adlı funksiya yaz: söz böyük/kiçik hərf fərqinə baxmadan soldan-sağa və sağdan-sola eyni oxunursa (məsələn `\"Ana\"`, `\"kələk\"`, `\"ütü\"`) `True`, əks halda `False` qaytarsın. İstifadəçidən bir söz oxu və funksiyanın nəticəsini çap et.","language":"python","reveal_title":"Əvvəlcə özün cəhd et — Nümunə həlli və izahı göstər","reveal_code":"def palindromdur(soz):\n    s = soz.lower()\n    return s == s[::-1]\n\nprint(palindromdur(input()))","verify_stdin":"Ana","reveal_explanation":"`soz.lower()` hərfləri kiçildir, `s[::-1]` isə sözün tərsini verir. İkisi bərabərdirsə (`s == s[::-1]`) söz palindromdur."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('d0ac2479-886e-4f29-8fa3-2031c5a80813', 'a736ad27-b438-4985-811f-c907175a9c53', 'az', 'quiz', 23, 'Dərs 6.1 üzrə qısa test', '{"display_mode":"inline"}'::jsonb, NULL, '4d2cfce4-f5f8-4808-8a7c-87cdf4e3065a', true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('4760d424-4ff0-4402-8ac9-2982ddc0271f', 'a736ad27-b438-4985-811f-c907175a9c53', 'az', 'summary', 24, 'Dərsin Xülasəsi', '{"key_takeaways":["Funksiya `def ad(parametr):` ilə təyin olunur və yalnız `ad(arqument)` ilə çağırılanda işləyir.","`return` hesablanmış nəticəni geri qaytarır və funksiyanı dərhal dayandırır.","Dövrün içində yığım apararkən `return` dövrdən SONRA yazılmalıdır."],"completion_criteria":["Parametr qəbul edib `return` ilə nəticə qaytaran funksiya yaza bilirəm","`print()` və `return` fərqini izah edə bilirəm","Funksiyanı bir neçə fərqli arqumentlə çağırıb yoxlaya bilirəm"],"next_step_hint":"Növbəti dərsdə funksiyalara arqument ötürməyin daha çevik yollarını — mövqeyə görə, ada görə (`keyword`) və susmaya görə (`default`) parametrləri, həmçinin bir funksiyadan bir neçə dəyər qaytarmağı öyrənəcəyik."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('d4527ff5-e768-4590-8846-89c49255ee61', '76629bce-8a61-477f-854d-58829604ed2a', 'az', 'paragraph', 1, 'Niyə bu mövzunu öyrənirik?', '{"text":"Dərs 4.4-də `print(\"A\", end=\"\")` yazanda əslində nə etdik? `print` funksiyasına birinci arqumenti mövqeyinə görə, `end=\"\"` arqumentini isə **adına görə** ötürdük; `end` yazmayanda isə o, **susmaya görə (default)** yeni sətir (`\"\\n\"`) götürürdü. İndi öz funksiyalarımızda bu imkanları necə quracağımızı öyrənirik.","objectives":["Parametr (funksiya başlığındakı dəyişən) ilə arqument (çağırışda göndərilən dəyər) terminlərini fərqləndirmək","Mövqeyə görə (`f(10, 20)`) və ada görə (`f(b=20, a=10)`) arqument ötürmək","Susmaya görə (`def salamla(ad, dil=\"az\"):`) default parametr təyin etmək","`return min_x, max_x` ilə bir funksiyadan bir neçə dəyər qaytarıb açılışla (`a, b = f(...)`) qəbul etmək"],"prerequisites":["Dərs 5.3: kortej açılışı (`a, b = ...`)","Dərs 6.1: `def`, parametr və `return`"]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('615f90ec-26b7-40ae-8fd0-e19672916f5d', '76629bce-8a61-477f-854d-58829604ed2a', 'az', 'heading', 2, NULL, '{"level":2,"text":"Mövqe, ad (keyword) və susmaya görə (default) dəyər"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('f256048d-6ad7-4563-879a-0bf8affd93c9', '76629bce-8a61-477f-854d-58829604ed2a', 'az', 'paragraph', 3, NULL, '{"text":"1) **Mövqeyə görə arqument:** `hesabla(100, 10)` yazanda 1-ci dəyər 1-ci parametrə, 2-ci dəyər 2-ci parametrə düşür. Sıranı səhv salsan, nəticə də səhv olar.\n\n2) **Ada görə (keyword) arqument:** `hesabla(endirim=10, qiymet=100)` yazanda parametrin adını açıq göstərirsən — sıra artıq önəmli deyil və kod daha oxunaqlı olur.\n\n3) **Susmaya görə (default) parametr:** `def salamla(ad, mesaj=\"Salam\"):` yazsaq, çağırışda 2-ci arqumenti verməsək (`salamla(\"Aysel\")`), `mesaj` avtomatik `\"Salam\"` olacaq; versək (`salamla(\"Aysel\", \"Xoş gəldin\")`), bizim verdiyimiz dəyər işləyəcək."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('4cccc8fd-9a8d-4916-8450-957fc286c055', '76629bce-8a61-477f-854d-58829604ed2a', 'az', 'example', 4, 'Analogiya: qəhvə sifarişi (susmaya görə şəkərsiz)', '{"scenario":"Kafedə \"Bir amerikano\" deyirsən — barista susmaya görə (default) orta ölçü və şəkərsiz hazırlayır. Yalnız fərqli istəyəndə \"böyük ölçü, 2 şəkərli\" deyə əlavə arqument verirsən.","language":"python","walkthrough":"Sintaksis qaydası: həm funksiyanı təyin edəndə (`def`), həm də çağıranda **adi (default-suz / mövqeli) elementlər həmişə əvvəldə**, default-lu / adlı elementlər isə **sonda** gəlməlidir."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('9f3bb415-c854-4bc8-8a89-e11bdc87be4f', '76629bce-8a61-477f-854d-58829604ed2a', 'az', 'heading', 5, NULL, '{"level":2,"text":"Texniki izah: sıra qaydaları və çoxlu return"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('9886d2e7-7c96-48b6-8905-2fe6903df0db', '76629bce-8a61-477f-854d-58829604ed2a', 'az', 'paragraph', 6, NULL, '{"text":"1) `def f(a, b=10):` düzgündür, amma `def f(a=10, b):` `SyntaxError` verir (default-lu parametrdən sonra default-suz parametr gələ bilməz).\n2) Çağırışda da mövqeli arqumentlər adlı arqumentlərdən əvvəl yazılır: `f(5, b=20)` düzgündür, `f(a=5, 20)` isə `SyntaxError` verir.\n3) Bir funksiyadan bir neçə nəticə qaytarmaq üçün `return cem, orta` yazırıq. Python onları avtomatik `(cem, orta)` kortejinə bükür və çağıran tərəfdə `c, o = statistika(ballar)` ilə birbaşa iki dəyişənə açmaq olur."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('712caa4b-c687-408e-878d-7d6e3eb497cd', '76629bce-8a61-477f-854d-58829604ed2a', 'az', 'code', 7, 'Default parametr və çoxlu return', '{"language":"python","filename":"args_sintaksis.py","code":"def qiymet_hesabla(mebleg, vergi=18):\n    yekun = mebleg + mebleg * vergi / 100\n    return yekun\n\nprint(qiymet_hesabla(100))\nprint(qiymet_hesabla(100, 10))\nprint(qiymet_hesabla(vergi=5, mebleg=200))","expected_output":"118.0\n110.0\n210.0"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('9ebab547-6d83-4b92-8ba6-28cb475868c1', '76629bce-8a61-477f-854d-58829604ed2a', 'az', 'code', 8, 'Nümunə 1: default parametrlə salamlaşma', '{"language":"python","filename":"default_param.py","code":"def salamla(ad, titul=\"Tələbə\"):\n    return f\"Salam, {titul} {ad}!\"\n\nprint(salamla(\"Aysel\"))\nprint(salamla(\"Murad\", \"Müəllim\"))\nprint(salamla(titul=\"Doktor\", ad=\"Ləman\"))","expected_output":"Salam, Tələbə Aysel!\nSalam, Müəllim Murad!\nSalam, Doktor Ləman!"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('fb6339d5-475a-49c6-88d8-225ba9d6d3cd', '76629bce-8a61-477f-854d-58829604ed2a', 'az', 'explanation', 9, 'Sətir-sətir izah və İcra addımları', '{"text":"2-ci arqument verilməyəndə `\"Tələbə\"`, veriləndə isə göndərilən dəyər istifadə olunur.","steps":[{"line":4,"note":"`salamla(\"Aysel\")` — `titul` verilmədiyi üçün susmaya görə `\"Tələbə\"` götürülür."},{"line":5,"note":"`salamla(\"Murad\", \"Müəllim\")` — `\"Müəllim\"` default dəyəri əvəz edir."},{"line":6,"note":"Ada görə (`keyword`) ötürəndə sıranı dəyişmək mümkündür."}]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('554c4ee4-0956-4b43-8c0f-b860a89d9d05', '76629bce-8a61-477f-854d-58829604ed2a', 'az', 'code', 10, 'Nümunə 2: funksiyadan bir neçə dəyər qaytarmaq (tuple unpacking)', '{"language":"python","filename":"multi_return.py","code":"def min_ve_maks(siyahi):\n    return min(siyahi), max(siyahi)\n\nen_kicik, en_boyuk = min_ve_maks([40, 10, 90, 25])\nprint(f\"Min: {en_kicik}, Maks: {en_boyuk}\")","expected_output":"Min: 10, Maks: 90"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('de6d31a3-6cd3-4f89-8603-7c0a29e7e313', '76629bce-8a61-477f-854d-58829604ed2a', 'az', 'explanation', 11, 'Sətir-sətir izah və İcra addımları', '{"text":"`return min(siyahi), max(siyahi)` iki dəyəri kortej kimi qaytarır və çağırışda iki dəyişənə açılır.","steps":[{"line":2,"note":"Funksiya `(10, 90)` kortejini qaytarır."},{"line":4,"note":"`en_kicik` 10, `en_boyuk` isə 90 dəyərini alır."}]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('aa30d352-69cf-4107-814f-589c7d1fa922', '76629bce-8a61-477f-854d-58829604ed2a', 'az', 'code', 12, 'Nümunə 3: dərəcə funksiyası (susmaya görə kvadrat)', '{"language":"python","filename":"quvvet_default.py","code":"def quvvet(eded, ust=2):\n    return eded ** ust\n\nprint(\"5-in kvadratı:\", quvvet(5))\nprint(\"5-in kubu:\", quvvet(5, 3))","expected_output":"5-in kvadratı: 25\n5-in kubu: 125"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('5bfec81c-88bf-4746-8413-22d47a996d75', '76629bce-8a61-477f-854d-58829604ed2a', 'az', 'explanation', 13, 'Sətir-sətir izah və İcra addımları', '{"text":"Ən çox kvadrat hesablandığı üçün `ust=2` default qoyulub; kub lazım olanda 2-ci arqument kimi `3` ötürülür.","steps":[{"line":4,"note":"`quvvet(5)` → `ust` 2 götürülür: `5 ** 2 = 25`."},{"line":5,"note":"`quvvet(5, 3)` → `ust` 3 olur: `5 ** 3 = 125`."}]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('bfaa7d9c-f9fe-4b80-8a38-29035db651f1', '76629bce-8a61-477f-854d-58829604ed2a', 'az', 'warning', 14, 'Xəta 1: default parametrdən sonra adi parametr yazmaq (SyntaxError)', '{"text":"Funksiya başlığında default dəyəri olan parametrlər həmişə sonda gəlməlidir.","common_mistake":"def f(a=1, b):\n    return a + b","why_it_happens":"Python `f(5)` çağırılanda `5`-in `a`-ya, yoxsa `b`-yə aid olduğunu bilməzdi (`SyntaxError: parameter without a default follows parameter with a default`).","corrected_code":"def f(b, a=1):\n    return a + b\nprint(f(5))","expected_error":"SyntaxError"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('86c255a9-8654-4d8f-8d16-096a5c53cf6c', '76629bce-8a61-477f-854d-58829604ed2a', 'az', 'warning', 15, 'Xəta 2: tələb olunan arqumenti ötürməmək (TypeError)', '{"text":"Default dəyəri olmayan parametr üçün arqument göndərilmədikdə `TypeError` yaranır.","common_mistake":"def topla(a, b):\n    return a + b\nprint(topla(5))","why_it_happens":"`b` parametrinin default dəyəri yoxdur və çağırışda verilməyib (`missing 1 required positional argument: ''b''`).","corrected_code":"def topla(a, b=0):\n    return a + b\nprint(topla(5))","expected_error":"TypeError"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('fae47931-6d3b-4d63-8e67-8d2ec087c946', '76629bce-8a61-477f-854d-58829604ed2a', 'az', 'exercise', 16, 'Praktik Tapşırıq: Endirimli qiymət funksiyası (default parametr)', '{"display_mode":"inline"}'::jsonb, '060d33fd-6f82-42f4-85fc-ce78b05d5efa', NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('b8d2f282-135b-499c-800c-28462a72c74e', '76629bce-8a61-477f-854d-58829604ed2a', 'az', 'explanation', 17, 'Həll və izah: Endirimli qiymət funksiyası (default parametr)', '{"text":"Əvvəlcə tapşırığı özün həll etməyə çalış. Ancaq ilişəndə və ya yoxlamaq istəyəndə aşağıdakı həllə bax.","language":"python","reveal_title":"Həlli və izahı göstər","reveal_code":"def endirimli_qiymet(qiymet, faiz=10):\n    return qiymet - qiymet * faiz / 100\n\nq = float(input())\nprint(endirimli_qiymet(q))\nprint(endirimli_qiymet(q, 25))","reveal_explanation":"`faiz=10` default parametrdir: `endirimli_qiymet(q)` çağırışında 10%, `endirimli_qiymet(q, 25)` çağırışında isə 25% tətbiq edilir.","verify_stdin":"200"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('099c52aa-44dd-4949-8859-cdfce9900e9a', '76629bce-8a61-477f-854d-58829604ed2a', 'az', 'exercise', 18, 'Praktik Tapşırıq: Tam bölmə və qalığı birlikdə qaytar', '{"display_mode":"inline"}'::jsonb, '45ebaf92-e2aa-40b0-8224-05ff85f04bcd', NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('36cf9d3e-efaf-4cc6-80e7-19636852439a', '76629bce-8a61-477f-854d-58829604ed2a', 'az', 'explanation', 19, 'Həll və izah: Tam bölmə və qalığı birlikdə qaytar', '{"text":"Əvvəlcə tapşırığı özün həll etməyə çalış. Ancaq ilişəndə və ya yoxlamaq istəyəndə aşağıdakı həllə bax.","language":"python","reveal_title":"Həlli və izahı göstər","reveal_code":"def bol_ve_qaliq(a, b):\n    return a // b, a % b\n\na = int(input())\nb = int(input())\ntam, qaliq = bol_ve_qaliq(a, b)\nprint(f\"Tam: {tam}, Qalıq: {qaliq}\")","reveal_explanation":"`return a // b, a % b` iki dəyəri kortej kimi qaytarır; `tam, qaliq = bol_ve_qaliq(a, b)` onları iki dəyişənə açır.","verify_stdin":"17\n5"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('6a4b578a-4049-467e-8375-a785762358bf', '76629bce-8a61-477f-854d-58829604ed2a', 'az', 'exercise', 20, 'Praktik Tapşırıq: Siyahı statistikası (cəm, min, maks)', '{"display_mode":"inline"}'::jsonb, '4f2d0cae-804f-4f18-8f03-e7d8b37779a0', NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('99082169-71e1-4784-84c1-e63aa3cc1ce6', '76629bce-8a61-477f-854d-58829604ed2a', 'az', 'explanation', 21, 'Həll və izah: Siyahı statistikası (cəm, min, maks)', '{"text":"Əvvəlcə tapşırığı özün həll etməyə çalış. Ancaq ilişəndə və ya yoxlamaq istəyəndə aşağıdakı həllə bax.","language":"python","reveal_title":"Həlli və izahı göstər","reveal_code":"def statistika(siyahi):\n    return sum(siyahi), min(siyahi), max(siyahi)\n\nededler = []\nfor h in input().split():\n    ededler.append(int(h))\nc, mn, mx = statistika(ededler)\nprint(c, mn, mx)","reveal_explanation":"`return sum(siyahi), min(siyahi), max(siyahi)` 3 elementli kortej qaytarır və `c, mn, mx` dəyişənlərinə açılır.","verify_stdin":"10 5 20"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('441814c2-695f-47f0-8468-994a9131ab28', '76629bce-8a61-477f-854d-58829604ed2a', 'az', 'explanation', 22, 'Çətinlik: Çərçivəli başlıq funksiyası', '{"text":"`basliq_qur(metn, simvol=\"*\", tekrar=3)` funksiyası yaz: mətnin sağında və solunda `simvol * tekrar` və bir boşluq olan sətir `return` etsin (məsələn `basliq_qur(\"Kodera\")` → `\"*** Kodera ***\"`, `basliq_qur(\"Kodera\", simvol=\"=\", tekrar=2)` → `\"== Kodera ==\"`). İstifadəçidən bir söz oxu, əvvəl default parametrlərlə, sonra `simvol=\"#\"` və `tekrar=2` ilə çağırıb çap et.","language":"python","reveal_title":"Əvvəlcə özün cəhd et — Nümunə həlli və izahı göstər","reveal_code":"def basliq_qur(metn, simvol=\"*\", tekrar=3):\n    kenar = simvol * tekrar\n    return f\"{kenar} {metn} {kenar}\"\n\ns = input()\nprint(basliq_qur(s))\nprint(basliq_qur(s, simvol=\"#\", tekrar=2))","verify_stdin":"Python","reveal_explanation":"`simvol * tekrar` məsələn `\"*\" * 3 = \"***\"` yaradır. Default parametrlər sayəsində həm tək arqumentlə, həm də adlı arqumentlərlə çevik çağırılır."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('4413e8d9-e5d6-41ff-8b8c-b7cc7b4c495a', '76629bce-8a61-477f-854d-58829604ed2a', 'az', 'quiz', 23, 'Dərs 6.2 üzrə qısa test', '{"display_mode":"inline"}'::jsonb, NULL, 'e9aa42a7-1d6a-4446-8fd5-bd8ab98beca3', true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('dc99c8d9-9c3a-443a-87a0-b6bc9353c1d3', '76629bce-8a61-477f-854d-58829604ed2a', 'az', 'summary', 24, 'Dərsin Xülasəsi', '{"key_takeaways":["Default parametrlər (`def f(a, b=10):`) arqument verilmədikdə ehtiyat dəyər təmin edir və həmişə sonda yazılır.","Adlı (`keyword`) arqumentlər (`f(b=20, a=10)`) sıradan asılılığı aradan qaldırır və oxunaqlılığı artırır.","`return x, y` kortej qaytarır və `a, b = f()` ilə birbaşa açılır."],"completion_criteria":["Default parametrli funksiya yaza və həm default-la, həm də yeni dəyərlə çağıra bilirəm","Funksiyadan 2-3 dəyəri birdən qaytarıb dəyişənlərə aça bilirəm"],"next_step_hint":"Funksiyanın içində yaratdığımız dəyişən funksiyadan çöldə görünürmü? Bəs çöldəki dəyişən funksiyanın içində necə davranır? Növbəti dərsdə Dəyişən Görünüş Sahəsini (`scope`), `lambda` funksiyalarını və Rekursiyanı öyrənəcəyik."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('88ab52ad-feb1-48ed-8e58-90fb61904a1d', 'dda1b341-54a6-431b-8114-6f301103d532', 'az', 'paragraph', 1, 'Niyə bu mövzunu öyrənirik?', '{"text":"Funksiyanın içində `cem = 0` yazanda çöldəki `cem` dəyişəni niyə dəyişmir? Siyahını sözlərin uzunluğuna və ya lüğətin`\"bal\"` açarına görə bir sətirdə necə sıralayaq? Bəs iç-içə qovluqlar və ya faktorial kimi öz-özünə oxşayan məsələləri necə həll edək? Bu dərsdə funksiyaların 3 vacib mexanizmini öyrənirik.","objectives":["Lokal (funksiya daxilindəki) və qlobal (funksiya xaricindəki) dəyişənlərin görünüş sahəsini (`scope`) ayırd etmək","Qlobal dəyişəni funksiya içində dəyişmək əvəzinə parametr qəbul edib `return` ilə qaytarmağın niyə daha təmiz olduğunu bilmək","`lambda x: ...` ilə kiçik adsız funksiya yazmaq və onu `sorted(..., key=...)` içində işlətmək","Rekursiyanın nə olduğunu, baza halının (`base case`) və rekursiv addımın rolunu izah etmək"],"prerequisites":["Dərs 6.1 və 6.2: `def`, parametrlər və `return`"]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('ac0bb670-563e-4251-8def-688ba75f3b1f', 'dda1b341-54a6-431b-8114-6f301103d532', 'az', 'heading', 2, NULL, '{"level":2,"text":"Scope (görünüş sahəsi), lambda və rekursiya"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('c79c3db3-64a3-414c-8b15-53009644aac2', 'dda1b341-54a6-431b-8114-6f301103d532', 'az', 'paragraph', 3, NULL, '{"text":"1) **Görünüş sahəsi (Scope):** Funksiyanın İÇİNDƏ yaradılan dəyişən **lokal dəyişəndir** — o, yalnız həmin funksiyanın içində yaşayır, funksiya bitəndə silinir və çöldən görünmür. Funksiyadan çöldə yaradılan dəyişən isə **qlobal dəyişəndir** — funksiya onu oxuya bilir, amma içəridə eyni adla `x = ...` yazsa, yeni lokal dəyişən yaradır (çöldəkini dəyişmir).\n\n2) **Lambda (adsız funksiya):** Yalnız tək bir ifadədən ibarət çox qısa funksiyanı `def` yazmadan bir sətirdə qurmaq üçündür: `kv = lambda x: x * x`. Ən çox `sorted(siyahi, key=lambda x: ...)` kimi sıralama qaydası verəndə işlədilir.\n\n3) **Rekursiya:** Funksiyanın öz bədənində **öz-özünü** daha kiçik arqumentlə çağırmasıdır (məsələn `faktorial(5)` → `5 * faktorial(4)`). Sonsuz davam etməməsi üçün mütləq dayanma nöqtəsi — **baza halı (base case)** (`if n == 1: return 1`) olmalıdır."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('3fb793e6-89eb-4cae-8859-be89ff75a2fb', 'dda1b341-54a6-431b-8114-6f301103d532', 'az', 'example', 4, 'Analogiya: otaqdakı qeyd dəftəri (lokal) və binanın elan lövhəsi (qlobal)', '{"scenario":"Hər işçinin öz otağında (funksiya daxilində) şəxsi qeyd dəftəri var — otaqdan çıxanda o qeydləri başqa otaqdakı adam görmür (lokal). Dəhlizdəki elan lövhəsini (qlobal) isə hamı oxuya bilir.","language":"python","walkthrough":"Rekursiya isə Matryoşka gəlincikləri kimidir: hər gəlinciyi açanda içindən eyni formada daha kiçik gəlincik çıxır, ən kiçik bütöv gəlinciyə (baza halına) çatanda açmaq dayanır."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('5c59ddcc-a38b-4954-81a5-4ac419615943', 'dda1b341-54a6-431b-8114-6f301103d532', 'az', 'heading', 5, NULL, '{"level":2,"text":"Texniki izah: UnboundLocalError, lambda key və rekursiya yığını"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('aecefd6e-7c7c-4d24-8ef0-61a645da030e', 'dda1b341-54a6-431b-8114-6f301103d532', 'az', 'paragraph', 6, NULL, '{"text":"1) **Scope qaydası:** Funksiyadan çöldə lokal dəyişənə müraciət `NameError` verir. Əgər qlobal `x` varsa və funksiyanın içində `x = x + 1` yazsanız, Python `x`-i lokal sanır və hələ dəyər almamış oxunduğu üçün `UnboundLocalError` verir. Ən yaxşı təcrübə: dəyəri parametr kimi ötür və yeni dəyəri `return` et.\n2) **Lambda:** `lambda p1, p2: ifade` avtomatik olaraq `ifade`-nin nəticəsini qaytarır (içində `return` sözü yazılmır).\n3) **Rekursiya:** Hər rekursiv çağırış iki hissədən ibarət olmalıdır: (a) **baza halı** — özünü çağırmadan birbaşa cavab qaytarır; (b) **rekursiv addım** — məsələni kiçildərək (məsələn `n - 1`) özünü çağırır. Baza halı olmasa `RecursionError` baş verir."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('8b527e7d-08d5-44e7-8aa1-22115b69f71b', 'dda1b341-54a6-431b-8114-6f301103d532', 'az', 'code', 7, 'Scope, lambda və rekursiya sintaksisi', '{"language":"python","filename":"scope_lambda_rec.py","code":"sozler = [\"nar\", \"alma\", \"banan\"]\nprint(sorted(sozler, key=lambda s: len(s)))\n\ndef fakt(n):\n    if n <= 1:\n        return 1\n    return n * fakt(n - 1)\n\nprint(\"5! =\", fakt(5))","expected_output":"[''nar'', ''alma'', ''banan'']\n5! = 120"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('6fdfecd2-d5e0-421f-8f2c-5491c5d78387', 'dda1b341-54a6-431b-8114-6f301103d532', 'az', 'code', 8, 'Nümunə 1: lokal və qlobal dəyişən müstəqilliyi', '{"language":"python","filename":"scope_numune.py","code":"x = 100\ndef sınaq():\n    x = 5\n    print(\"Funksiya içində x:\", x)\n\nsınaq()\nprint(\"Çöldəki x dəyişmədi:\", x)","expected_output":"Funksiya içində x: 5\nÇöldəki x dəyişmədi: 100"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('decc6e8d-ac0d-4dc3-83fc-e812a84b50ee', 'dda1b341-54a6-431b-8114-6f301103d532', 'az', 'explanation', 9, 'Sətir-sətir izah və İcra addımları', '{"text":"Funksiyanın içindəki `x = 5` yalnız lokal `x` yaradır, çöldəki `x = 100` toxunulmaz qalır.","steps":[{"line":1,"note":"Qlobal `x = 100` yaradılır."},{"line":3,"note":"`sınaq()` içindəki `x = 5` tamamilə ayrı lokal dəyişəndir."},{"line":7,"note":"Funksiya bitəndən sonra qlobal `x` yenə `100`-dür."}]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('a85a2fc7-ba64-4dcf-8044-24b589ccc53d', 'dda1b341-54a6-431b-8114-6f301103d532', 'az', 'code', 10, 'Nümunə 2: lambda ilə lüğətlər siyahısını bala görə sıralamaq', '{"language":"python","filename":"lambda_sort.py","code":"telebeler = [\n    {\"ad\": \"Aysel\", \"bal\": 88},\n    {\"ad\": \"Murad\", \"bal\": 95},\n    {\"ad\": \"Ləman\", \"bal\": 72},\n]\nsirali = sorted(telebeler, key=lambda t: t[\"bal\"], reverse=True)\nfor t in sirali:\n    print(f\"{t[''ad'']}: {t[''bal'']}\")","expected_output":"Murad: 95\nAysel: 88\nLəman: 72"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('2c2080ae-b639-49e3-8741-20e5eb56ab2e', 'dda1b341-54a6-431b-8114-6f301103d532', 'az', 'explanation', 11, 'Sətir-sətir izah və İcra addımları', '{"text":"`key=lambda t: t[\"bal\"]` Python-a deyir ki, hər tələbə lüğətini onun `\"bal\"` dəyərinə görə müqayisə et; `reverse=True` isə böyükdən kiçiyə düzür.","steps":[{"line":6,"note":"`lambda t: t[\"bal\"]` hər lüğətdən balı çıxarır (88, 95, 72)."},{"line":7,"note":"`reverse=True` olduğu üçün 95 → 88 → 72 sırası ilə düzülür."}]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('fbbd2f59-b201-4c8d-81b0-264fd323e137', 'dda1b341-54a6-431b-8114-6f301103d532', 'az', 'code', 12, 'Nümunə 3: rekursiya ilə 1-dən n-ə qədər cəm', '{"language":"python","filename":"rekursiya_cem.py","code":"def rek_cem(n):\n    if n == 1:\n        return 1\n    return n + rek_cem(n - 1)\n\nprint(rek_cem(4))","expected_output":"10"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('a0d20f8c-d5d8-4a46-83cb-9af8d77045cf', 'dda1b341-54a6-431b-8114-6f301103d532', 'az', 'explanation', 13, 'Sətir-sətir izah və İcra addımları', '{"text":"`rek_cem(4)` → `4 + rek_cem(3)` → `4 + 3 + rek_cem(2)` → `4 + 3 + 2 + 1 = 10`.","steps":[{"line":2,"note":"Baza halı: `n == 1` olduqda özünü çağırmır, birbaşa `1` qaytarır."},{"line":4,"note":"Rekursiv addım: `n + rek_cem(n - 1)` ilə məsələni bir vahid kiçildir."}]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('b2f0ca96-0c0a-4157-82d1-e81ac22cc4f2', 'dda1b341-54a6-431b-8114-6f301103d532', 'az', 'warning', 14, 'Xəta 1: lokal dəyişəni funksiyadan çöldə oxumaq (NameError)', '{"text":"Funksiya daxilində yaradılan dəyişən çöldə mövcud deyil.","common_mistake":"def hesabla():\n    gizli_cavab = 42\nhesabla()\nprint(gizli_cavab)","why_it_happens":"`gizli_cavab` yalnız `hesabla()` işləyərkən lokal olaraq mövcud idi. Çöldə istifadə etmək üçün onu `return` etmək lazımdır.","corrected_code":"def hesabla():\n    gizli_cavab = 42\n    return gizli_cavab\ncavab = hesabla()\nprint(cavab)","expected_error":"NameError"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('9a4b990e-6ffc-4096-81f1-a72d8dca67b1', 'dda1b341-54a6-431b-8114-6f301103d532', 'az', 'warning', 15, 'Xəta 2: baza halı olmayan rekursiya (RecursionError)', '{"text":"Dayanma şərti olmadıqda funksiya özünü sonsuz çağırır və yaddaş limiti dolur.","common_mistake":"def sonsuz(n):\n    return sonsuz(n - 1)\nsonsuz(5)","why_it_happens":"Heç bir `if` (baza halı) olmadığı üçün çağırışlar dayanmır və Python `RecursionError: maximum recursion depth exceeded` ilə proqramı qoruyur.","corrected_code":"def geri(n):\n    if n <= 0:\n        return 0\n    return geri(n - 1)\nprint(geri(5))","expected_error":"RecursionError"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('c3267413-af00-48b7-815b-bc860c667746', 'dda1b341-54a6-431b-8114-6f301103d532', 'az', 'exercise', 16, 'Praktik Tapşırıq: Sözləri uzunluğuna görə sırala (lambda)', '{"display_mode":"inline"}'::jsonb, 'd3958b1c-617d-4afb-8d66-25fa29ca96de', NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('8ad4c373-18a4-4b94-8878-0724cc705fda', 'dda1b341-54a6-431b-8114-6f301103d532', 'az', 'explanation', 17, 'Həll və izah: Sözləri uzunluğuna görə sırala (lambda)', '{"text":"Əvvəlcə tapşırığı özün həll etməyə çalış. Ancaq ilişəndə və ya yoxlamaq istəyəndə aşağıdakı həllə bax.","language":"python","reveal_title":"Həlli və izahı göstər","reveal_code":"sozler = input().split()\nsirali = sorted(sozler, key=lambda s: len(s))\nprint(\" \".join(sirali))","reveal_explanation":"`key=lambda s: len(s)` hər sözün uzunluğunu açar kimi verir və `sorted()` sözləri həmin uzunluğa görə artan sırada düzür.","verify_stdin":"proqram kod python"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('1b3d5568-e032-40d7-82b9-181ee71be77f', 'dda1b341-54a6-431b-8114-6f301103d532', 'az', 'exercise', 18, 'Praktik Tapşırıq: Rekursiya ilə rəqəmlərin cəmi', '{"display_mode":"inline"}'::jsonb, '47445a4f-ce7e-430e-825e-49d18fa4b594', NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('9fc1b6ac-048f-4fd5-8360-8c9c2e7e158a', 'dda1b341-54a6-431b-8114-6f301103d532', 'az', 'explanation', 19, 'Həll və izah: Rekursiya ilə rəqəmlərin cəmi', '{"text":"Əvvəlcə tapşırığı özün həll etməyə çalış. Ancaq ilişəndə və ya yoxlamaq istəyəndə aşağıdakı həllə bax.","language":"python","reveal_title":"Həlli və izahı göstər","reveal_code":"def reqem_cemi(n):\n    if n < 10:\n        return n\n    return (n % 10) + reqem_cemi(n // 10)\n\nprint(reqem_cemi(int(input())))","reveal_explanation":"`n % 10` son rəqəmi verir, `n // 10` isə qalan rəqəmləri kiçik məsələ kimi `reqem_cemi`-nə ötürür. Tək rəqəmə (`n < 10`) çatdıqda rekursiya dayanır.","verify_stdin":"1234"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('bb2db7d6-1f5d-43f1-8578-7004f072d6a8', 'dda1b341-54a6-431b-8114-6f301103d532', 'az', 'explanation', 20, 'Çətinlik: Məhsulları qiymətə görə sırala', '{"text":"Əvvəl N, sonra N sətirdə `<məhsul> <qiymət>` (tam ədəd) verilir. Onları `(ad, qiymet)` kortejləri kimi siyahıya yığ, `sorted(..., key=lambda x: x[1])` ilə ən ucuzdan ən bahalıya sırala və hər birini `<ad>: <qiymet>` kimi çap et.","language":"python","reveal_title":"Əvvəlcə özün cəhd et — Nümunə həlli və izahı göstər","reveal_code":"n = int(input())\nmehsullar = []\nfor i in range(n):\n    ad, q = input().split()\n    mehsullar.append((ad, int(q)))\nfor ad, q in sorted(mehsullar, key=lambda m: m[1]):\n    print(f\"{ad}: {q}\")","verify_stdin":"3\nKitab 12\nQələm 2\nDəftər 5","reveal_explanation":"Hər kortejdə 1-ci indeks (`m[1]`) qiymətdir. `key=lambda m: m[1]` kortejləri qiymətə görə sıralayır."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('d743a722-36f5-4524-8574-676018bb13b8', 'dda1b341-54a6-431b-8114-6f301103d532', 'az', 'quiz', 21, 'Dərs 6.3 üzrə qısa test', '{"display_mode":"inline"}'::jsonb, NULL, '1d39fc12-99b4-4022-8b8f-aada5c07a075', true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('c50f2371-a022-4908-8783-b314f7a6f468', 'dda1b341-54a6-431b-8114-6f301103d532', 'az', 'summary', 22, 'Dərsin Xülasəsi', '{"key_takeaways":["Funksiya daxilində yaradılan dəyişənlər lokaldır; məlumatı funksiya ilə `parametr → return` vasitəsilə mübadilə et.","`lambda x: ...` birsətirli adsız funksiyadır, `sorted(..., key=...)` üçün idealdır.","Hər rekursiv funksiyanın mütləq dayanma nöqtəsi (baza halı) olmalıdır."],"completion_criteria":["Lokal və qlobal dəyişən fərqini kod üzərində göstərə bilirəm","`sorted()` içində `key=lambda ...` işlədə bilirəm","Sadə rekursiv funksiyada baza halını və rekursiv addımı ayıra bilirəm"],"next_step_hint":"İndi Modul 6-nın yekun layihəsində bir neçə kiçik, təmiz funksiyanı bir-biri ilə əlaqələndirib tam funksional **Sifariş və Çek Hesablayıcı Sistem** quracağıq."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('02eb57da-9a43-4928-84f7-775886fbbcce', '0939359d-2dc2-4c37-8c05-2c883e8ae159', 'az', 'paragraph', 1, 'Niyə bu mövzunu öyrənirik?', '{"text":"Peşəkar proqramçılar 200 sətirlik tək bir qarışıq kod yazmırlar — məsələni hər biri tək bir iş görən kiçik funksiyalara bölürlər (buna **dekompozisiya** deyilir). Belə kodu həm oxumaq, həm də test etmək çox asandır.","objectives":["Məsələni 3 müstəqil funksiyaya bölmək və bir funksiyanın içindən digərini çağırmaq","`ara_cem(sifarisler)`, `endirim_faizi(mebleg, vip=False)` və `yekun_hesabla(sifarisler, vip=False)` funksiyalarını qurmaq","Hər funksiyanı ayrıca test halları ilə yoxlamaq"],"prerequisites":["Dərs 5.1–5.5: siyahılar və lüğətlər","Dərs 6.1–6.3: funksiyalar, default parametrlər və `return`"]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('25a6a4e6-9313-4687-8e3b-a0393f8778c4', '0939359d-2dc2-4c37-8c05-2c883e8ae159', 'az', 'heading', 2, NULL, '{"level":2,"text":"Layihənin arxitekturası: 3 kiçik funksiya"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('dcde11ae-b343-49b1-8b7c-55147755b93f', '0939359d-2dc2-4c37-8c05-2c883e8ae159', 'az', 'paragraph', 3, NULL, '{"text":"Mağaza üçün çek hesablayan sistem qururuq. Tək böyük kod əvəzinə 3 funksiya yazırıq:\n1) `ara_cem(qiymetler)` — qiymətlər siyahısının cəmini qaytarır.\n2) `endirim_faizi(mebleg, vip=False)` — əgər `mebleg >= 100` olarsa əsas endirim `10`%, əks halda `0`%-dir; əgər `vip` `True`-dursa üstünə əlavə `5`% gəlir. Faizi (`0`, `5`, `10` və ya `15`) qaytarır.\n3) `yekun_hesabla(qiymetler, vip=False)` — yuxarıdakı iki funksiyanı çağırır, endirimi çıxır və `round(yekun, 2)` qaytarır."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('7cc56e98-d897-4788-8315-a86678c02918', '0939359d-2dc2-4c37-8c05-2c883e8ae159', 'az', 'example', 4, 'Analogiya: mətbəx komandası', '{"scenario":"Restoranda bir aşpaz tərəvəzi doğrayır (`ara_cem`), ikincisi sousu hazırlayır (`endirim_faizi`), baş aşpaz isə onları birləşdirib boşqabı təqdim edir (`yekun_hesabla`). Hər kəsin vəzifəsi aydındır.","language":"python","walkthrough":"Bir funksiyanın digər funksiyanı çağırması kod təkrarını sıfıra endirir: endirim qaydası dəyişsə, yalnız `endirim_faizi` funksiyasına toxunursan."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('d9c24796-177f-452c-87ab-24820d53a25b', '0939359d-2dc2-4c37-8c05-2c883e8ae159', 'az', 'heading', 5, NULL, '{"level":2,"text":"Texniki tələblər və dekompozisiya planı"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('898ab841-d14f-4286-8b59-89632777ebe2', '0939359d-2dc2-4c37-8c05-2c883e8ae159', 'az', 'paragraph', 6, NULL, '{"text":"1) `ara_cem(qiymetler)` → `return sum(qiymetler)`.\n2) `endirim_faizi(mebleg, vip=False)` → `faiz = 10 if mebleg >= 100 else 0`; `if vip: faiz = faiz + 5`; `return faiz`.\n3) `yekun_hesabla(qiymetler, vip=False)` → `cem = ara_cem(qiymetler)`, `faiz = endirim_faizi(cem, vip)`, `return round(cem - cem * faiz / 100, 2)`."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('7498c4a8-fbfb-43a3-8e36-fd87395f7b8b', '0939359d-2dc2-4c37-8c05-2c883e8ae159', 'az', 'code', 7, 'Funksiyanın başqa funksiyanı çağırması', '{"language":"python","filename":"func_chain.py","code":"def kvadrat(x):\n    return x * x\n\ndef kvadratlar_cemi(a, b):\n    return kvadrat(a) + kvadrat(b)\n\nprint(kvadratlar_cemi(3, 4))","expected_output":"25"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('833b2477-bf79-433b-8a96-cd375b9999d7', '0939359d-2dc2-4c37-8c05-2c883e8ae159', 'az', 'code', 8, 'Nümunə: 3 funksiyalı çek sistemi', '{"language":"python","filename":"cek_numune.py","code":"def ara_cem(qiymetler):\n    return sum(qiymetler)\n\ndef endirim_faizi(mebleg, vip=False):\n    faiz = 0\n    if mebleg >= 100:\n        faiz = 10\n    if vip:\n        faiz = faiz + 5\n    return faiz\n\ndef yekun_hesabla(qiymetler, vip=False):\n    cem = ara_cem(qiymetler)\n    faiz = endirim_faizi(cem, vip=vip)\n    return round(cem - cem * faiz / 100, 2)\n\nprint(\"Adi 120 AZN:\", yekun_hesabla([50, 70]))\nprint(\"VIP 120 AZN:\", yekun_hesabla([50, 70], vip=True))","expected_output":"Adi 120 AZN: 108.0\nVIP 120 AZN: 102.0"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('8f95f601-0358-4621-815b-08b19e4654b9', '0939359d-2dc2-4c37-8c05-2c883e8ae159', 'az', 'explanation', 9, 'Sətir-sətir izah və İcra addımları', '{"text":"120 AZN üçün adi müştəri 10% (108.0), VIP müştəri isə 10% + 5% = 15% (102.0) endirim alır.","steps":[{"line":13,"note":"`ara_cem([50, 70])` → `120`."},{"line":14,"note":"`endirim_faizi(120, vip=True)` → `10 + 5 = 15`."},{"line":15,"note":"`120 - 120 * 15 / 100 = 102.0` qaytarılır."}]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('a6d7eb17-53ea-49d7-8145-9136f1d2b427', '0939359d-2dc2-4c37-8c05-2c883e8ae159', 'az', 'warning', 10, 'Xəta: köməkçi funksiyada return əvəzinə print yazmaq (TypeError)', '{"text":"`ara_cem` dəyəri `print` edib `return` etməsə, `yekun_hesabla` içində `cem` `None` olur və riyazi əməliyyat çökür.","common_mistake":"def ara_cem(q):\n    print(sum(q))\ndef yekun(q):\n    return ara_cem(q) * 0.9\nyekun([50, 50])","why_it_happens":"`ara_cem(q)` geri `None` qaytarır və `None * 0.9` ifadəsi `TypeError: unsupported operand type(s) for *: ''NoneType'' and ''float''` verir.","corrected_code":"def ara_cem(q):\n    return sum(q)\ndef yekun(q):\n    return ara_cem(q) * 0.9\nprint(yekun([50, 50]))","expected_error":"TypeError"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('4d1a809a-e5ac-4d7a-8288-eb66c309268b', '0939359d-2dc2-4c37-8c05-2c883e8ae159', 'az', 'exercise', 11, 'Praktik Tapşırıq: Modul 6 Layihəsi: Sifariş və Çek Hesablayıcı', '{"display_mode":"inline"}'::jsonb, 'b33545c0-46a5-4efd-83ec-287d82db165a', NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('58ca977b-5656-4632-8217-5b43a9d4df00', '0939359d-2dc2-4c37-8c05-2c883e8ae159', 'az', 'explanation', 12, 'Həll və izah: Modul 6 Layihəsi: Sifariş və Çek Hesablayıcı', '{"text":"Əvvəlcə tapşırığı özün həll etməyə çalış. Ancaq ilişəndə və ya yoxlamaq istəyəndə aşağıdakı həllə bax.","language":"python","reveal_title":"Həlli və izahı göstər","reveal_code":"def ara_cem(qiymetler):\n    return sum(qiymetler)\n\ndef endirim_faizi(mebleg, vip=False):\n    faiz = 0\n    if mebleg >= 100:\n        faiz = 10\n    if vip:\n        faiz = faiz + 5\n    return faiz\n\ndef yekun_hesabla(qiymetler, vip=False):\n    cem = ara_cem(qiymetler)\n    faiz = endirim_faizi(cem, vip=vip)\n    return round(cem - cem * faiz / 100, 2)\n\nqiymetler = []\nfor h in input().split():\n    qiymetler.append(int(h))\nstatus = input().strip()\nprint(yekun_hesabla(qiymetler, vip=(status == \"vip\")))","reveal_explanation":"Hər üç funksiya müstəqil şəkildə öz işini görür və `return` edir. `vip=(status == \"vip\")` ifadəsi `\"vip\"` olduqda `True`, `\"adi\"` olduqda `False` ötürür.","verify_stdin":"50 70\nvip"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('1f539d4f-afd9-403e-80c7-32f51fc7ae03', '0939359d-2dc2-4c37-8c05-2c883e8ae159', 'az', 'explanation', 13, 'Çətinlik: Çatdırılma haqqı funksiyasını əlavə et', '{"text":"`catdirilma(yekun_mebleg)` funksiyası əlavə et: endirimdən sonrakı `yekun_mebleg >= 50` olarsa çatdırılma pulsuzdur (`0`), əks halda `5` AZN-dir. İstifadəçidən qiymətləri və statusu oxu, `yekun + catdirilma(yekun)` dəyərini çap et.","language":"python","reveal_title":"Əvvəlcə özün cəhd et — Nümunə həlli və izahı göstər","reveal_code":"def ara_cem(qiymetler):\n    return sum(qiymetler)\n\ndef endirim_faizi(mebleg, vip=False):\n    faiz = 10 if mebleg >= 100 else 0\n    if vip:\n        faiz = faiz + 5\n    return faiz\n\ndef yekun_hesabla(qiymetler, vip=False):\n    cem = ara_cem(qiymetler)\n    faiz = endirim_faizi(cem, vip=vip)\n    return round(cem - cem * faiz / 100, 2)\n\ndef catdirilma(yekun_mebleg):\n    if yekun_mebleg >= 50:\n        return 0\n    return 5\n\nq = []\nfor h in input().split():\n    q.append(int(h))\nst = input().strip()\ny = yekun_hesabla(q, vip=(st == \"vip\"))\nprint(y + catdirilma(y))","verify_stdin":"20 20\nadi","reveal_explanation":"Dekompozisiyanın gücü buradadır: mövcud 3 funksiyaya toxunmadan 4-cü `catdirilma` funksiyasını əlavə edib birləşdirdik."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('7be4a650-35f8-49a0-85c7-856d0ee3fba1', '0939359d-2dc2-4c37-8c05-2c883e8ae159', 'az', 'quiz', 14, 'Dərs 6.4 Layihə testi', '{"display_mode":"inline"}'::jsonb, NULL, 'e3f0effc-c15c-4300-885a-5ef957ef56ea', true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('f7ab4208-a905-4da2-8312-a8e46a00769a', '0939359d-2dc2-4c37-8c05-2c883e8ae159', 'az', 'summary', 15, 'Dərsin Xülasəsi', '{"key_takeaways":["Böyük məsələni hər biri tək bir iş görən kiçik funksiyalara böl (dekompozisiya).","Köməkçi funksiyalar nəticəni `print` yox, `return` etməlidir ki, digər funksiyalar onu işlədə bilsin."],"completion_criteria":["Bir-birini çağıran 3 funksiyadan ibarət sistemi müstəqil qura bilirəm","Hər funksiyanı ayrıca test edə bilirəm"],"next_step_hint":"Təbriklər, Modul 6 tamamlandı! Öz funksiyalarımızı yazmağı öyrəndik. Növbəti modulda (Modul 7) Python-un hazır **Modullarını və Standart Kitabxanasını (`import math`, `random`)**, öz modulumuzu yaratmağı, **Fayllarla işləməyi** və **Xətaları idarə etməyi (`try / except`)** öyrənəcəyik."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('f2f42f2f-0ec5-4943-83bc-4c13ac0657d3', 'f09bc33c-1378-4d4e-8207-a0a4a5d3e8b2', 'az', 'paragraph', 1, 'Niyə bu mövzunu öyrənirik?', '{"text":"Kvadrat kök, yuvarlaqlaşdırma, təsadüfi ədəd seçimi və ya JSON formatına çevirmə kimi yüzlərlə funksiyanı hər dəfə sıfırdan yazmaq lazım deyil. Python özü ilə birlikdə \"batareyaları daxilində\" (**Standart Kitabxana**) gəlir. Bu hazır alət qutularına **modul** deyilir və `import` əmri ilə proqrama qoşulur.","objectives":["`import modul`, `from modul import ad` və `import modul as qisa` yazılışlarını fərqləndirmək","`math` modulundan `sqrt()`, `ceil()`, `floor()`, `pi` istifadə etmək","`random` modulundan `randint()`, `choice()` və təkrarlanan nəticə üçün `seed()` işlətmək","`json` modulundan `dumps()` və `loads()` ilə lüğəti JSON mətninə və əksinə çevirmək"],"prerequisites":["Dərs 5.1–5.5: siyahılar və lüğətlər","Dərs 6.1–6.2: funksiyaların çağırılması"]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('aea0b4c5-c748-4fb5-8e84-802d0df237ac', 'f09bc33c-1378-4d4e-8207-a0a4a5d3e8b2', 'az', 'heading', 2, NULL, '{"level":2,"text":"Modul və import nədir?"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('d5e07df9-714a-4166-8d37-2d4b2ab22f1c', 'f09bc33c-1378-4d4e-8207-a0a4a5d3e8b2', 'az', 'paragraph', 3, NULL, '{"text":"**Modul** — içində hazır funksiyalar və sabitlər saxlanılan `.py` faylıdır. Onu proqramımıza qoşmağın 3 yolu var:\n1) `import math` → bütöv qutunu gətirir, içindəkiləri nöqtə ilə çağırırıq: `math.sqrt(16)`.\n2) `from math import sqrt, ceil` → qutudan yalnız seçdiyimiz alətləri çıxarır, birbaşa `sqrt(16)` yazırıq.\n3) `import datetime as dt` → modula qısa ləqəb (`dt`) verir.\n\n**Ən vacib standart modullar:**\n- `math` — riyaziyyat (`sqrt` kökaltı, `ceil` yuxarı tam ədədə, `floor` aşağı tam ədədə yuvarlaqlaşdırma).\n- `random` — təsadüfi ədəd (`randint(a, b)` — həm `a`, həm `b` DAXİLDİR!) və siyahıdan seçim (`choice(siyahi)`).\n- `json` — Python lüğət/siyahısını beynəlxalq JSON mətninə (`json.dumps()`) və JSON mətnini geri Python obyektinə (`json.loads()`) çevirir."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('719b3e16-1b08-4b19-894f-b27c4a197c24', 'f09bc33c-1378-4d4e-8207-a0a4a5d3e8b2', 'az', 'example', 4, 'Analogiya: mətbəx şkafındakı xüsusi alət qutuları', '{"scenario":"Gündəlik qaşıq-çəngəl (`print`, `len`, `sum`) həmişə masanın üstündədir. Amma mikser (`math`) və ya tərəzi (`json`) şkafda qutudadır — yalnız lazım olanda şkafdan çıxarıb (`import`) işlədirsən ki, masa qarışmasın.","language":"python","walkthrough":"Diqqət: `range(1, 6)`-da `6` daxil deyildi, amma `random.randint(1, 6)` funksiyasında **hər iki sərhəd (1 də, 6 da) daxildir** (zər atışı kimi 1..6 verir). Testlərdə eyni təsadüfi ardıcıllığı almaq üçün `random.seed(42)` işlədilir."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('efab4799-fad1-4511-86d0-652494ca329c', 'f09bc33c-1378-4d4e-8207-a0a4a5d3e8b2', 'az', 'heading', 5, NULL, '{"level":2,"text":"Texniki izah: math, random və json"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('4fc64628-e5e7-4666-81b6-1830098ae453', 'f09bc33c-1378-4d4e-8207-a0a4a5d3e8b2', 'az', 'paragraph', 6, NULL, '{"text":"1) `math.sqrt(x)` həmişə `float` qaytarır (`math.sqrt(25)` → `5.0`). `math.ceil(3.1)` → `4` (yuxarı), `math.floor(3.9)` → `3` (aşağı).\n2) `random.seed(n)` təsadüfi ədəd generatorunu sabit başlanğıc nöqtəsinə qurur — eyni seed ilə kod hər dəfə eyni nəticəni verir (avtomatik testlər və elmi təcrübələr üçün əvəzolunmazdır).\n3) `json.loads(''{\"ad\": \"Aysel\", \"bal\": 95}'')` JSON mətnini oxuyub Python `dict` qaytarır; `json.dumps(d)` isə `dict`-i JSON mətninə (`str`) çevirir."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('ac898621-5061-4705-8923-e0920ce1f87f', 'f09bc33c-1378-4d4e-8207-a0a4a5d3e8b2', 'az', 'code', 7, 'math, random və json nümunəsi', '{"language":"python","filename":"modullar_sintaksis.py","code":"import math\nimport json\nprint(math.sqrt(25), math.ceil(4.2), math.floor(4.9))\nmelumat = json.loads(''{\"kurs\": \"Python\", \"modul\": 7}'')\nprint(melumat[\"kurs\"], melumat[\"modul\"])","expected_output":"5.0 5 4\nPython 7"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('f6fb4fe8-fb6f-495d-8b8c-4b1689acafdf', 'f09bc33c-1378-4d4e-8207-a0a4a5d3e8b2', 'az', 'code', 8, 'Nümunə 1: math modulu ilə Pifaqor hipotenuzu və qutu sayı', '{"language":"python","filename":"math_numune.py","code":"import math\na = 3\nb = 4\nc = math.sqrt(a * a + b * b)\ninsan_sayi = 17\nmasin_tutumu = 4\nmasin_sayi = math.ceil(insan_sayi / masin_tutumu)\nprint(\"Hipotenuz:\", c)\nprint(\"Lazım olan maşın:\", masin_sayi)","expected_output":"Hipotenuz: 5.0\nLazım olan maşın: 5"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('704d61e2-cc25-4585-8787-ea033343875a', 'f09bc33c-1378-4d4e-8207-a0a4a5d3e8b2', 'az', 'explanation', 9, 'Sətir-sətir izah və İcra addımları', '{"text":"17 nəfər üçün 4 nəfərlik maşın: `17 / 4 = 4.25` — yarımçıq maşın olmadığı üçün `math.ceil()` yuxarı tam ədədə (`5`-ə) tamamlayır.","steps":[{"line":4,"note":"`math.sqrt(9 + 16)` → `5.0`."},{"line":7,"note":"`math.ceil(4.25)` yuxarıya yuvarlaqlaşdırıb `5` tam ədədini verir."}]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('1831a00d-a092-4da5-8f0f-cad507930cee', 'f09bc33c-1378-4d4e-8207-a0a4a5d3e8b2', 'az', 'code', 10, 'Nümunə 2: random.seed() ilə təkrarlanan təsadüfi seçim', '{"language":"python","filename":"random_seed.py","code":"import random\nrandom.seed(10)\nprint(\"Zər:\", random.randint(1, 6))\nadlar = [\"Aysel\", \"Murad\", \"Ləman\"]\nprint(\"Qalib:\", random.choice(adlar))","expected_output":"Zər: 5\nQalib: Aysel"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('c90a64e7-0a2a-40af-899d-c1aeb2c5cff0', 'f09bc33c-1378-4d4e-8207-a0a4a5d3e8b2', 'az', 'explanation', 11, 'Sətir-sətir izah və İcra addımları', '{"text":"`random.seed(10)` sayəsində bu kod hər kompüterdə həmişə `5` və `Aysel` çıxarır.","steps":[{"line":2,"note":"Generator `10` nömrəli başlanğıc vəziyyətinə qurulur."},{"line":3,"note":"`randint(1, 6)` 1..6 aralığından (6 daxil) ədəd seçir."},{"line":5,"note":"`choice(adlar)` siyahıdan bir element seçir."}]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('03378537-fc57-4fa8-87ef-e26fe32b8554', 'f09bc33c-1378-4d4e-8207-a0a4a5d3e8b2', 'az', 'code', 12, 'Nümunə 3: json.loads və json.dumps', '{"language":"python","filename":"json_numune.py","code":"import json\nmetn = ''{\"ad\": \"Aysel\", \"ballar\": [90, 100]}''\nd = json.loads(metn)\nd[\"ballar\"].append(95)\nyeni_json = json.dumps(d)\nprint(yeni_json)","expected_output":"{\"ad\": \"Aysel\", \"ballar\": [90, 100, 95]}"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('dc5ecadf-7375-42d4-815d-68f891128f40', 'f09bc33c-1378-4d4e-8207-a0a4a5d3e8b2', 'az', 'explanation', 13, 'Sətir-sətir izah və İcra addımları', '{"text":"JSON mətnini Python lüğətinə çeviririk, siyahıya `95` əlavə edirik və yenidən JSON mətninə çeviririk.","steps":[{"line":3,"note":"`json.loads` mətni (`str`) həqiqi `dict` obyektinə çevirir."},{"line":5,"note":"`json.dumps` dəyişdirilmiş lüğəti yenidən standart JSON mətninə çevirir."}]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('65058f8f-0147-485e-88cf-5faa83aeee81', 'f09bc33c-1378-4d4e-8207-a0a4a5d3e8b2', 'az', 'warning', 14, 'Xəta 1: import etmədən modulu çağırmaq (NameError)', '{"text":"`import math` yazmadan `math.sqrt(9)` çağırmaq.","common_mistake":"print(math.sqrt(9))","why_it_happens":"Standart kitabxana modulları yaddaşa yalnız `import` əmri ilə yüklənir (`NameError: name ''math'' is not defined`).","corrected_code":"import math\nprint(math.sqrt(9))","expected_error":"NameError"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('ef62455f-603c-419b-872a-db2b61d12d6b', 'f09bc33c-1378-4d4e-8207-a0a4a5d3e8b2', 'az', 'warning', 15, 'Xəta 2: from math import sqrt yazdıqdan sonra math.sqrt çağırmaq', '{"text":"Yalnız `sqrt` gətirildikdə `math` adı özü mövcud olmur.","common_mistake":"from math import sqrt\nprint(math.sqrt(16))","why_it_happens":"`from math import sqrt` yalnız `sqrt` adını gətirir, `math` adını yox. Ya `sqrt(16)` yaz, ya da `import math`.","corrected_code":"from math import sqrt\nprint(sqrt(16))","expected_error":"NameError"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('046212ce-a5a4-430e-8284-d16e879ef0f0', 'f09bc33c-1378-4d4e-8207-a0a4a5d3e8b2', 'az', 'exercise', 16, 'Praktik Tapşırıq: Qutuların sayı (math.ceil)', '{"display_mode":"inline"}'::jsonb, '7f1e4102-ab7a-44c0-8f41-c5f10e30817e', NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('af7afbc5-7398-40a2-8bb3-70b47f90d46c', 'f09bc33c-1378-4d4e-8207-a0a4a5d3e8b2', 'az', 'explanation', 17, 'Həll və izah: Qutuların sayı (math.ceil)', '{"text":"Əvvəlcə tapşırığı özün həll etməyə çalış. Ancaq ilişəndə və ya yoxlamaq istəyəndə aşağıdakı həllə bax.","language":"python","reveal_title":"Həlli və izahı göstər","reveal_code":"import math\nmehsul = int(input())\ntutum = int(input())\nprint(math.ceil(mehsul / tutum))","reveal_explanation":"`mehsul / tutum` kəsr nəticə verir, `math.ceil()` isə onu yuxarı tam ədədə tamamlayır (məsələn `17 / 5 = 3.4` → `4` qutu).","verify_stdin":"17\n5"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('fbc572c5-f21e-492e-8f89-d42df50bec70', 'f09bc33c-1378-4d4e-8207-a0a4a5d3e8b2', 'az', 'exercise', 18, 'Praktik Tapşırıq: JSON sətirindən qiymət hesablamaq', '{"display_mode":"inline"}'::jsonb, 'a99813de-0d2f-42c3-88c1-43f6902be81c', NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('76108227-ef18-4a77-8fb0-f24580c1d8eb', 'f09bc33c-1378-4d4e-8207-a0a4a5d3e8b2', 'az', 'explanation', 19, 'Həll və izah: JSON sətirindən qiymət hesablamaq', '{"text":"Əvvəlcə tapşırığı özün həll etməyə çalış. Ancaq ilişəndə və ya yoxlamaq istəyəndə aşağıdakı həllə bax.","language":"python","reveal_title":"Həlli və izahı göstər","reveal_code":"import json\nd = json.loads(input())\nprint(f\"{d[''ad'']}: {d[''qiymet''] * d[''say'']}\")","reveal_explanation":"`json.loads(input())` JSON mətnini Python lüğətinə çevirir, sonra `\"ad\"`, `\"qiymet\"` və `\"say\"` açarları ilə məbləğ hesablanır.","verify_stdin":"{\"ad\": \"Kitab\", \"qiymet\": 12, \"say\": 3}"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('87b7cb0d-d2ba-4df8-8d7d-d0b14efad8bc', 'f09bc33c-1378-4d4e-8207-a0a4a5d3e8b2', 'az', 'explanation', 20, 'Çətinlik: İki nöqtə arasındakı məsafə (Evklid məsafəsi)', '{"text":"Bir sətirdə 4 tam ədəd verilir: `x1 y1 x2 y2`. `math.sqrt((x2 - x1)**2 + (y2 - y1)**2)` düsturu ilə iki nöqtə arasındakı məsafəni tap və `round(..., 2)` ilə çap et.","language":"python","reveal_title":"Əvvəlcə özün cəhd et — Nümunə həlli və izahı göstər","reveal_code":"import math\nx1, y1, x2, y2 = [int(h) for h in input().split()]\nmesafe = math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2)\nprint(round(mesafe, 2))","verify_stdin":"0 0 3 4","reveal_explanation":"`(3 - 0)**2 + (4 - 0)**2 = 9 + 16 = 25`, `math.sqrt(25) = 5.0`."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('ea61f2ca-f7a9-4241-8997-24939bf2dc56', 'f09bc33c-1378-4d4e-8207-a0a4a5d3e8b2', 'az', 'quiz', 21, 'Dərs 7.1 üzrə qısa test', '{"display_mode":"inline"}'::jsonb, NULL, '5a91dc1d-69d4-4b0c-8663-2cc6f49da9ef', true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('71f749bc-9241-4895-8f25-16c2fa7907b4', 'f09bc33c-1378-4d4e-8207-a0a4a5d3e8b2', 'az', 'summary', 22, 'Dərsin Xülasəsi', '{"key_takeaways":["`import modul` standart kitabxana modullarını proqrama qoşur.","`math` (`sqrt`, `ceil`, `floor`), `random` (`randint`, `choice`, `seed`), `json` (`loads`, `dumps`) gündəlik ən vacib modullardır."],"completion_criteria":["`math` və `json` modullarını import edib məsələ həll edə bilirəm","`import m` ilə `from m import f` arasındakı fərqi bilirəm"],"next_step_hint":"İndiyə qədər kodu Kodera-nın brauzer redaktorunda işlədirdik. Bəs öz kompüterində Python-u necə quraşdırırsan, VS Code redaktorunda `.py` fayllarını və öz şəxsi modulunu necə yaradırsan? Növbəti dərsdə bunu öyrənirik."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('60fb76f1-8aa8-4158-80c9-aaed94e71ac3', 'd9953ab3-50c9-436b-8d9d-4058016a683f', 'az', 'paragraph', 1, 'Niyə bu mövzunu öyrənirik?', '{"text":"Brauzerdə məşq etmək başlanğıc üçün əladır, amma müstəqil proqramçı olmaq üçün öz kompüterində Python quraşdırmağı, peşəkar kod redaktorunda (IDE) layihə qovluğu açmağı və kodunu bir neçə `.py` faylına (öz modullarına) bölməyi bacarmalısan.","objectives":["`python.org`-dan Python 3.12+ quraşdırarkən **\"Add python.exe to PATH\"** seçiminin niyə vacib olduğunu bilmək","Terminalda `python --version` və `python proqram.py` əmrləri ilə skripti işə salmaq","Kod redaktoru / IDE (VS Code, PyCharm, IDLE) anlayışını və öz faylını modul kimi `import` etməyi anlamaq","Faylın adını standart modul adı ilə (`random.py`, `math.py`) eyni qoymamaq qaydasını (kölgələmə tələsini) bilmək","`if __name__ == \"__main__\":` blokunun nə iş gördüyünü izah etmək"],"prerequisites":["Dərs 6.1: funksiyalar","Dərs 7.1: `import` və modullar"]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('4efcf3f1-dbf1-4ffc-85a4-16212781882f', 'd9953ab3-50c9-436b-8d9d-4058016a683f', 'az', 'heading', 2, NULL, '{"level":2,"text":"Kompüterdə Python mühiti və çoxfayllı proqram"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('43227fb9-7537-4d98-8b11-e4312cd1216e', 'd9953ab3-50c9-436b-8d9d-4058016a683f', 'az', 'paragraph', 3, NULL, '{"text":"**1) Python-un quraşdırılması:**\n- Rəsmi `https://www.python.org/downloads/` səhifəsindən Python 3.12+ yüklənir.\n- Windows quraşdırıcısının ilk pəncərəsində aşağıdakı **\"Add python.exe to PATH\"** xanasını mütləq işarələ! Bu, kompüterin terminalına (PowerShell / CMD) `python` əmrini harada axtaracağını öyrədir.\n- Terminalı açıb `python --version` yazanda `Python 3.12.x` çıxırsa, hər şey hazırdır.\n\n**2) IDE və Kod Redaktoru nədir?**\nKod adi mətn olduğu üçün onu Notepad-də də yazmaq olar, amma peşəkarlar **VS Code** və ya **PyCharm** işlədir: onlar açar sözləri rəngləyir, girintini (4 boşluq) avtomatik qoyur, sintaksis səhvini dərhal altından xətlə göstərir və bir düymə ilə terminalda `python salam.py` işlədir.\n\n**3) Öz modulunu yaratmaq və `__name__`:**\nEyni qovluqda `hesab.py` faylı yaradıb içində `def topla(a, b): return a + b` yazsan, başqa `esas.py` faylında `import hesab` yazıb `hesab.topla(3, 4)` çağıra bilərsən! Hər `.py` faylı özü bir moduldur."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('5c5abac4-0520-4baf-8a86-91a72c55133b', 'd9953ab3-50c9-436b-8d9d-4058016a683f', 'az', 'example', 4, 'Analogiya: emalatxana (IDE) və ayrı-ayrı alət çekmecələri (.py faylları)', '{"scenario":"Bütün alətləri və detalları bir otağın ortasına töksən (1000 sətirlik tək fayl), axtardığını tapa bilməzsən. Emalatxanada (VS Code layihə qovluğunda) elektrik alətlərini bir çekmecəyə (`hesab.py`), boya alətlərini başqa çekmecəyə (`format.py`) yığırsan və əsas masada (`esas.py`) lazım olanı `import` edirsən.","language":"python","walkthrough":"Python faylı birbaşa işə salınanda onun daxili `__name__` dəyişəni `\"__main__\"` olur; başqa fayldan `import` ediləndə isə `__name__` faylın öz adına (`\"hesab\"`) bərabər olur. Buna görə yalnız birbaşa işə salınanda işləməli olan test kodlarını `if __name__ == \"__main__\":` blokunun içinə yazırıq."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('ea5e488c-96b3-4402-8ed7-0aef5dd90f4d', 'd9953ab3-50c9-436b-8d9d-4058016a683f', 'az', 'heading', 5, NULL, '{"level":2,"text":"Texniki izah: PATH, modul kölgələməsi (shadowing) və __name__"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('dc915aae-ee4f-4da5-8715-739546274eee', 'd9953ab3-50c9-436b-8d9d-4058016a683f', 'az', 'paragraph', 6, NULL, '{"text":"1) **PATH nədir?** Əməliyyat sisteminin əmrləri axtardığı qovluqlar siyahısıdır. Python PATH-a əlavə edilməsə, terminalda `python` yazanda `\"python is not recognized\"` xətası çıxır.\n2) **Çox təhlükəli başlanğıc xətası — Modul Kölgələməsi (Shadowing):** Öz faylının adını heç vaxt `random.py`, `math.py`, `json.py` qoyma! Əgər öz faylını `random.py` adlandırsan və içində `import random` yazsan, Python standart `random` kitabxanasını yox, sənin öz faylını yükləyəcək və `random.randint` tapılmayacaq (`AttributeError`).\n3) **`if __name__ == \"__main__\":`** — bir faylı həm müstəqil proqram kimi işlətməyə, həm də başqa fayllara təmiz modul kimi `import` etməyə imkan verir."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('59a7e6c0-e4ec-45d7-8827-a9e4544a835b', 'd9953ab3-50c9-436b-8d9d-4058016a683f', 'az', 'code', 7, 'Birbaşa icra yoxlaması: __name__ == "__main__"', '{"language":"python","filename":"modul_numune.py","code":"def kvadrat(x):\n    return x * x\n\nif __name__ == \"__main__\":\n    print(\"Birbaşa işə salındı:\", kvadrat(6))","expected_output":"Birbaşa işə salındı: 36"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('71f2bb10-ff12-4ad6-8808-90ca4721a07b', 'd9953ab3-50c9-436b-8d9d-4058016a683f', 'az', 'code', 8, 'Nümunə 1: __name__ dəyişəninin dəyərini görmək', '{"language":"python","filename":"name_yoxla.py","code":"import math\nprint(\"Bu faylın __name__ dəyəri:\", __name__)\nprint(\"math modulunun __name__ dəyəri:\", math.__name__)","expected_output":"Bu faylın __name__ dəyəri: __main__\nmath modulunun __name__ dəyəri: math"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('7c07a3c1-4992-4f5d-8645-15c30cfcba76', 'd9953ab3-50c9-436b-8d9d-4058016a683f', 'az', 'explanation', 9, 'Sətir-sətir izah və İcra addımları', '{"text":"Birbaşa işə salınan faylın `__name__` dəyəri `\"__main__\"`, `import` edilmiş modulunku isə öz adı (`\"math\"`) olur.","steps":[{"line":2,"note":"Hazırkı skript birbaşa icra olunduğu üçün `__name__` → `\"__main__\"`."},{"line":3,"note":"`import` olunmuş `math` modulunun `__name__` atributu isə `\"math\"`-dır."}]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('1b35d31d-5444-415c-8d86-70d7aad3e61a', 'd9953ab3-50c9-436b-8d9d-4058016a683f', 'az', 'code', 10, 'Nümunə 2: təmiz modul quruluşu (funksiyalar + main qoruyucusu)', '{"language":"python","filename":"vergi_modulu.py","code":"VERGI_DERECESI = 0.18\n\ndef vergi_hesabla(mebleg):\n    return round(mebleg * VERGI_DERECESI, 2)\n\ndef yekun_mebleg(mebleg):\n    return round(mebleg + vergi_hesabla(mebleg), 2)\n\nif __name__ == \"__main__\":\n    print(\"Vergi:\", vergi_hesabla(100))\n    print(\"Yekun:\", yekun_mebleg(100))","expected_output":"Vergi: 18.0\nYekun: 118.0"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('c59cead0-f6f2-4680-800f-64c6228fbdda', 'd9953ab3-50c9-436b-8d9d-4058016a683f', 'az', 'explanation', 11, 'Sətir-sətir izah və İcra addımları', '{"text":"Yuxarıda sabit (`VERGI_DERECESI`) və funksiyalar təyin edilir, ən aşağıda isə `if __name__ == \"__main__\":` içində yoxlama aparılır.","steps":[{"line":1,"note":"Böyük hərflə yazılan `VERGI_DERECESI` PEP 8-ə görə modul sabitidir."},{"line":9,"note":"Başqa fayl bu modulu `import` etsə, 10–11-ci sətirlər avtomatik çap olunub ekranı çirkləndirməyəcək."}]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('ac3b0224-da9f-4f98-8026-3db2a752b49c', 'd9953ab3-50c9-436b-8d9d-4058016a683f', 'az', 'warning', 12, 'Xəta 1: terminal komandasını Python kodunun içinə yazmaq (SyntaxError)', '{"text":"`python --version` və ya `pip install` terminal (PowerShell/CMD) əmridir, `.py` faylının içinə yazılmır!","common_mistake":"python --version","why_it_happens":"Python faylının içində `python --version` yazanda interpreter `python` və `version` adlı iki dəyişəni çıxmağa çalışır və `NameError: name ''python'' is not defined` verir. Python daxilində versiyanı görmək üçün `import sys; print(sys.version)` yazılır.","corrected_code":"import sys\nprint(sys.version_info.major)","expected_error":"NameError"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('ea7840b7-2b73-4607-8e5f-f3900f7b3269', 'd9953ab3-50c9-436b-8d9d-4058016a683f', 'az', 'warning', 13, 'Xəta 2: öz dəyişən və ya fayl adını modul adı ilə eyni qoymaq (kölgələmə)', '{"text":"`import math` etdikdən sonra `math = 10` yazmaq `math` modulunu əzir.","common_mistake":"import math\nmath = 10\nprint(math.sqrt(9))","why_it_happens":"`math = 10` sətri `math` adını moduldan ayırıb adi `10` tam ədədinə bağlayır. Sonra `10.sqrt(9)` çağırılanda `AttributeError: ''int'' object has no attribute ''sqrt''` baş verir.","corrected_code":"import math\nqiymet = 10\nprint(math.sqrt(9), qiymet)","expected_error":"AttributeError"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('f76ba710-2730-4c79-87d0-1d9213df5ed6', 'd9953ab3-50c9-436b-8d9d-4058016a683f', 'az', 'exercise', 14, 'Praktik Tapşırıq: Modul quruluşu: çevrənin uzunluğu və sahəsi', '{"display_mode":"inline"}'::jsonb, '1e1a0b2b-fc99-47f2-8077-0e88d1a0fcb4', NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('abb2067f-5011-41bb-8b10-a2b33bbbcc50', 'd9953ab3-50c9-436b-8d9d-4058016a683f', 'az', 'explanation', 15, 'Həll və izah: Modul quruluşu: çevrənin uzunluğu və sahəsi', '{"text":"Əvvəlcə tapşırığı özün həll etməyə çalış. Ancaq ilişəndə və ya yoxlamaq istəyəndə aşağıdakı həllə bax.","language":"python","reveal_title":"Həlli və izahı göstər","reveal_code":"import math\n\ndef cevre_uzunlugu(r):\n    return round(2 * math.pi * r, 2)\n\ndef daire_sahesi(r):\n    return round(math.pi * r * r, 2)\n\nif __name__ == \"__main__\":\n    r = float(input())\n    print(cevre_uzunlugu(r))\n    print(daire_sahesi(r))","reveal_explanation":"`math.pi` $\\pi \\approx 3.14159...$ sabitini verir. Funksiyalar modul səviyyəsində təyin edilir, `input()` və `print()` isə `if __name__ == \"__main__\":` qoruyucusunun içində yerləşir.","verify_stdin":"10"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('597a8c09-89d0-46d1-891c-17269d6d109e', 'd9953ab3-50c9-436b-8d9d-4058016a683f', 'az', 'explanation', 16, 'Çətinlik: Fayl adının standart modulla toqquşub-toqquşmadığını yoxla', '{"text":"Standart modul adları siyahısı verilib: `qadagan = {\"math\", \"random\", \"json\", \"sys\", \"time\"}`. İstifadəçi yaratmaq istədiyi faylın adını daxil edir (məsələn `random.py` və ya `hesab.py`). Sondakı `.py` hissəsini kənarlaşdır və ad `qadagan` çoxluğundadırsa `Təhlükəli ad: standart modulu kölgələyir`, əks halda `Yararlı fayl adı` çap et.","language":"python","reveal_title":"Əvvəlcə özün cəhd et — Nümunə həlli və izahı göstər","reveal_code":"qadagan = {\"math\", \"random\", \"json\", \"sys\", \"time\"}\nfayl = input().strip()\nif fayl.endswith(\".py\"):\n    ad = fayl[:-3]\nelse:\n    ad = fayl\nif ad in qadagan:\n    print(\"Təhlükəli ad: standart modulu kölgələyir\")\nelse:\n    print(\"Yararlı fayl adı\")","verify_stdin":"random.py","reveal_explanation":"`fayl[:-3]` sondakı 3 simvolu (`.py`) kəsir. Əgər qalan ad `qadagan` çoxluğunda varsa, həmin ad standart kitabxananı kölgələyəcəyi üçün xəbərdarlıq verilir."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('526676b8-3a80-4df3-8038-0b66847231b7', 'd9953ab3-50c9-436b-8d9d-4058016a683f', 'az', 'quiz', 17, 'Dərs 7.2 üzrə qısa test', '{"display_mode":"inline"}'::jsonb, NULL, '007bfae1-08ec-415a-8f91-1479c4e468cd', true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('a7d73c96-fc38-48b7-8e62-1d628849089a', 'd9953ab3-50c9-436b-8d9d-4058016a683f', 'az', 'summary', 18, 'Dərsin Xülasəsi', '{"key_takeaways":["Kompüterdə Python quraşdırarkən \"Add to PATH\" seçilir və `python --version` ilə yoxlanılır.","Hər `.py` faylı bir moduldur; öz fayllarını standart modul adları (`random.py`, `math.py`) ilə adlandırma.","`if __name__ == \"__main__\":` bloku yalnız fayl birbaşa işə salınanda icra olunur."],"completion_criteria":["Kompüterdə `.py` faylının necə yaradılıb işə salındığını bilirəm","Modul kölgələməsi (shadowing) xətasını və `__name__ == \"__main__\"` qaydasını izah edə bilirəm"],"next_step_hint":"Proqram bağlananda bütün dəyişənlər RAM yaddaşından silinir. Bəs nəticələri diskdə qalıcı olaraq necə saxlayaq və sonradan oxuyaq? Növbəti dərsdə **Fayllarla İşləməyi (`open`, `with`, oxuma/yazma)** öyrənəcəyik."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('ac62598c-ba28-433b-8d40-0ed58e5f7623', 'd80d93f2-7ac2-4b11-8b37-e53b6b97a721', 'az', 'paragraph', 1, 'Niyə bu mövzunu öyrənirik?', '{"text":"Proqram işini bitirib bağlanan kimi dəyişənlərdəki və siyahılardakı bütün məlumatlar operativ yaddaşdan (RAM) silinir. Hesabatları, istifadəçi qeydlərini və ya oyun xallarını qalıcı olaraq diskdə saxlamaq üçün **fayllarla işləməyi** bilməliyik.","objectives":["`with open(fayl, rejim, encoding=\"utf-8\") as f:` blokunun niyə ən təhlükəsiz yol olduğunu bilmək","`\"w\"` (yenidən yazma), `\"a\"` (sona əlavə etmə) və `\"r\"` (oxuma) rejimlərinin fərqini izah etmək","`f.write()` ilə fayla mətn yazmaq (`\\n` yeni sətir simvolunun vacibliyi)","`f.read()` və `for setir in f:` ilə faylı oxuyub `.strip()` ilə təmizləmək"],"prerequisites":["Dərs 3.1: `\\n`, `.strip()` və `.split()`","Dərs 4.1: `for` dövrü"]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('28ae0a30-ca86-437b-8b51-42925ebbaca7', 'd80d93f2-7ac2-4b11-8b37-e53b6b97a721', 'az', 'heading', 2, NULL, '{"level":2,"text":"Fayl açmaq, yazmaq və oxumaq"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('1e6bd42a-10e9-4150-8bfa-217a4b5a62f2', 'd80d93f2-7ac2-4b11-8b37-e53b6b97a721', 'az', 'paragraph', 3, NULL, '{"text":"Faylla işləmək 3 addımdan ibarətdir: **aç → oxu/yaz → bağla**. Faylı bağlamağı unutmamaq üçün Python-da **`with open(...) as f:`** konstruksiyası işlədilir: blok bitən kimi Python faylı özü avtomatik bağlayır.\n\n**3 əsas rejim:**\n- `\"w\"` (**write** — yaz): fayl yoxdursa yaradır; **varsa içini tam silib** sıfırdan yazır!\n- `\"a\"` (**append** — əlavə et): faylın köhnə məzmununa toxunmur, yeni mətni **sonuna** əlavə edir.\n- `\"r\"` (**read** — oxu): mövcud faylı oxuyur (fayl yoxdursa `FileNotFoundError` verir).\n\nAzərbaycan hərflərinin (`ə, ö, ü, ğ, ç, ş`) pozulmaması üçün həmişə `encoding=\"utf-8\"` göstərilir."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('7a1c77f6-d15a-4cdd-8a82-108fc1a14770', 'd80d93f2-7ac2-4b11-8b37-e53b6b97a721', 'az', 'example', 4, 'Analogiya: yazı lövhəsi ("w") vs. gündəlik dəftər ("a")', '{"scenario":"`\"w\"` rejimi sinifdəki ağ lövhə kimidir: yeni dərs başlayanda əvvəl lövhəni təmiz silirsən, sonra yazırsan. `\"a\"` rejimi isə gündəlik dəftərdir: dünən yazdıqlarını silmirsən, növbəti boş sətirdən davam edirsən.","language":"python","walkthrough":"Vacib fərq: `print()` funksiyası sonda özü avtomatik yeni sətrə (`\\n`) keçir, amma `f.write()` **keçmir**! Yeni sətir üçün mətnin sonuna `\\n` simvolunu özün yazmalısan: `f.write(\"Salam\\n\")`."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('ce772839-be81-4ce1-809e-9470ced3b7ac', 'd80d93f2-7ac2-4b11-8b37-e53b6b97a721', 'az', 'heading', 5, NULL, '{"level":2,"text":"Texniki izah: with kontekst meneceri və sətirbəsətir oxuma"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('b3ce3393-f2d0-4824-850f-51063e2b186a', 'd80d93f2-7ac2-4b11-8b37-e53b6b97a721', 'az', 'paragraph', 6, NULL, '{"text":"1) `with open(\"qeyd.txt\", \"w\", encoding=\"utf-8\") as f:` blokunda `f` fayl obyektidir. Blokdan çıxanda (hətta xəta baş versə belə) `f.close()` avtomatik çağırılır.\n2) Faylı oxuyarkən `for setir in f:` hər sətri sonundakı `\\n` simvolu ilə birlikdə gətirir. Ona görə sətri emal etməzdən əvvəl `setir = setir.strip()` yazmaq standart qaydadır."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('d0f22cda-418d-4b97-813f-447b18d6dec2', 'd80d93f2-7ac2-4b11-8b37-e53b6b97a721', 'az', 'code', 7, 'Fayla yazmaq və dərhal oxumaq', '{"language":"python","filename":"file_sintaksis.py","code":"with open(\"_kodera_sınaq.txt\", \"w\", encoding=\"utf-8\") as f:\n    f.write(\"Aysel 95\\n\")\n    f.write(\"Murad 88\\n\")\n\nwith open(\"_kodera_sınaq.txt\", \"r\", encoding=\"utf-8\") as f:\n    for setir in f:\n        print(setir.strip())","expected_output":"Aysel 95\nMurad 88"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('4e9f44ad-bac6-4cce-8637-1be68221bdd8', 'd80d93f2-7ac2-4b11-8b37-e53b6b97a721', 'az', 'code', 8, 'Nümunə 1: "w" (sıfırdan yazma) və "a" (sona əlavə etmə) fərqi', '{"language":"python","filename":"file_w_vs_a.py","code":"with open(\"_kodera_log.txt\", \"w\", encoding=\"utf-8\") as f:\n    f.write(\"1-ci qeyd\\n\")\n\nwith open(\"_kodera_log.txt\", \"a\", encoding=\"utf-8\") as f:\n    f.write(\"2-ci qeyd\\n\")\n\nwith open(\"_kodera_log.txt\", \"r\", encoding=\"utf-8\") as f:\n    print(f.read().strip())","expected_output":"1-ci qeyd\n2-ci qeyd"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('61d4a157-757b-4cd8-88b1-57148796eb0c', 'd80d93f2-7ac2-4b11-8b37-e53b6b97a721', 'az', 'explanation', 9, 'Sətir-sətir izah və İcra addımları', '{"text":"Əvvəl `\"w\"` ilə faylı yaradıb 1-ci sətri yazırıq, sonra `\"a\"` ilə 1-ci sətri silmədən 2-ci sətri sonuna əlavə edirik.","steps":[{"line":1,"note":"`\"w\"` rejimi `_kodera_log.txt` faylını sıfırdan yaradır."},{"line":4,"note":"`\"a\"` rejimi faylın sonuna keçir və `\"2-ci qeyd\\n\"` əlavə edir."},{"line":8,"note":"`f.read()` bütün faylı tək mətn kimi oxuyur."}]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('5219c6fa-81c6-4ea8-8d3a-7f0f33eb8e1b', 'd80d93f2-7ac2-4b11-8b37-e53b6b97a721', 'az', 'code', 10, 'Nümunə 2: fayldakı ədədləri oxuyub cəmini hesablamaq', '{"language":"python","filename":"file_cem.py","code":"with open(\"_kodera_ededler.txt\", \"w\", encoding=\"utf-8\") as f:\n    f.write(\"10\\n25\\n15\\n\")\n\ncem = 0\nwith open(\"_kodera_ededler.txt\", \"r\", encoding=\"utf-8\") as f:\n    for setir in f:\n        cem = cem + int(setir.strip())\nprint(\"Fayldakı cəm:\", cem)","expected_output":"Fayldakı cəm: 50"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('03f5cb41-faa6-4928-8b49-8f7532b28ba4', 'd80d93f2-7ac2-4b11-8b37-e53b6b97a721', 'az', 'explanation', 11, 'Sətir-sətir izah və İcra addımları', '{"text":"Fayldan oxunan hər sətir `str` olduğu üçün `int(setir.strip())` ilə tam ədədə çevirib toplayırıq.","steps":[{"line":6,"note":"`for setir in f:` faylı sətirbəsətir oxuyur (`\"10\\n\"`, `\"25\\n\"`, `\"15\\n\"`)."},{"line":7,"note":"`int(setir.strip())` boşluğu/yeni sətri təmizləyib ədədə çevirir."}]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('8ab07aad-163f-4594-8099-589e4131b731', 'd80d93f2-7ac2-4b11-8b37-e53b6b97a721', 'az', 'warning', 12, 'Xəta 1: mövcud olmayan faylı "r" ilə açmaq (FileNotFoundError)', '{"text":"Oxuma (`\"r\"`) rejimində fayl diskdə yoxdursa Python xəta verir.","common_mistake":"with open(\"_olmayan_fayl_999.txt\", \"r\", encoding=\"utf-8\") as f:\n    print(f.read())","why_it_happens":"`\"r\"` rejimi yeni fayl yaratmır; fayl tapılmadıqda `FileNotFoundError` qaldırır.","corrected_code":"with open(\"_kodera_yeni.txt\", \"w\", encoding=\"utf-8\") as f:\n    f.write(\"Salam\")\nwith open(\"_kodera_yeni.txt\", \"r\", encoding=\"utf-8\") as f:\n    print(f.read())","expected_error":"FileNotFoundError"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('18ccb353-e6c7-4f00-8913-d402d3cf107b', 'd80d93f2-7ac2-4b11-8b37-e53b6b97a721', 'az', 'warning', 13, 'Xəta 2: f.write() içində \n unudulması', '{"text":"Ayrı `f.write()` çağırışları `\\n` olmadan bütün sözləri bir sətrə yapışdırır.","common_mistake":"with open(\"_kodera_bitisik.txt\", \"w\", encoding=\"utf-8\") as f:\n    f.write(\"Bir\")\n    f.write(\"İki\")\nwith open(\"_kodera_bitisik.txt\", \"r\", encoding=\"utf-8\") as f:\n    print(f.read())","why_it_happens":"`f.write()` sonda yeni sətir əlavə etmir, ona görə faylda `\"Birİki\"` yazılır.","corrected_code":"with open(\"_kodera_bitisik.txt\", \"w\", encoding=\"utf-8\") as f:\n    f.write(\"Bir\\n\")\n    f.write(\"İki\\n\")\nwith open(\"_kodera_bitisik.txt\", \"r\", encoding=\"utf-8\") as f:\n    print(f.read().strip())"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('bdd59a25-f100-479b-8e26-eaa2f9701e59', 'd80d93f2-7ac2-4b11-8b37-e53b6b97a721', 'az', 'exercise', 14, 'Praktik Tapşırıq: Fayla yaz və sətir sayını oxu', '{"display_mode":"inline"}'::jsonb, '855a2b2b-0640-49d9-827c-fef751e7d212', NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('186f473f-fb72-47a4-8ae3-a9eec8450411', 'd80d93f2-7ac2-4b11-8b37-e53b6b97a721', 'az', 'explanation', 15, 'Həll və izah: Fayla yaz və sətir sayını oxu', '{"text":"Əvvəlcə tapşırığı özün həll etməyə çalış. Ancaq ilişəndə və ya yoxlamaq istəyəndə aşağıdakı həllə bax.","language":"python","reveal_title":"Həlli və izahı göstər","reveal_code":"n = int(input())\nwith open(\"qeydler.txt\", \"w\", encoding=\"utf-8\") as f:\n    for i in range(n):\n        f.write(input() + \"\\n\")\n\nsetirler = []\nwith open(\"qeydler.txt\", \"r\", encoding=\"utf-8\") as f:\n    for s in f:\n        setirler.append(s.strip())\nprint(len(setirler))\nprint(setirler[0])","reveal_explanation":"1-ci `with open(\"qeydler.txt\", \"w\", ...)` blokunda `n` sətir fayla yazılır. 2-ci `with open(\"qeydler.txt\", \"r\", ...)` blokunda sətirlər fayldan oxunub siyahıya yığılır.","verify_stdin":"2\nSalam\nKodera"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('7c1288d6-e548-465e-8745-fc7978d034c1', 'd80d93f2-7ac2-4b11-8b37-e53b6b97a721', 'az', 'exercise', 16, 'Praktik Tapşırıq: Xərclər faylından ümumi məbləği hesabla', '{"display_mode":"inline"}'::jsonb, '88c947a6-49e1-4783-8780-e4a804aabf0a', NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('dbf0ba33-e9ba-4453-887b-c2fae90c93c7', 'd80d93f2-7ac2-4b11-8b37-e53b6b97a721', 'az', 'explanation', 17, 'Həll və izah: Xərclər faylından ümumi məbləği hesabla', '{"text":"Əvvəlcə tapşırığı özün həll etməyə çalış. Ancaq ilişəndə və ya yoxlamaq istəyəndə aşağıdakı həllə bax.","language":"python","reveal_title":"Həlli və izahı göstər","reveal_code":"n = int(input())\nwith open(\"xercler.txt\", \"w\", encoding=\"utf-8\") as f:\n    for i in range(n):\n        f.write(input() + \"\\n\")\n\ncem = 0\nwith open(\"xercler.txt\", \"r\", encoding=\"utf-8\") as f:\n    for setir in f:\n        h = setir.strip().split()\n        cem = cem + int(h[1])\nprint(cem)","reveal_explanation":"Fayldan oxunan hər sətir `.strip().split()` ilə iki hissəyə ayrılır (`h[0]` kateqoriya, `h[1]` məbləğ) və `int(h[1])` cəmə toplanır.","verify_stdin":"2\nYemək 15\nYol 5"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('291931eb-d1ab-46a7-80ba-368438ac4b00', 'd80d93f2-7ac2-4b11-8b37-e53b6b97a721', 'az', 'explanation', 18, 'Çətinlik: Bal jurnalını fayla yaz və əlaçıları oxu', '{"text":"Əvvəl N, sonra N sətirdə `<ad> <bal>` verilir. Hamısını `\"jurnal.txt\"` faylına yaz. Sonra faylı `\"r\"` rejimində oxu və yalnız balı `90` və ya daha yüksək olan tələbələrin adlarını ayrı sətirlərdə çap et.","language":"python","reveal_title":"Əvvəlcə özün cəhd et — Nümunə həlli və izahı göstər","reveal_code":"n = int(input())\nwith open(\"jurnal.txt\", \"w\", encoding=\"utf-8\") as f:\n    for i in range(n):\n        f.write(input() + \"\\n\")\nwith open(\"jurnal.txt\", \"r\", encoding=\"utf-8\") as f:\n    for setir in f:\n        ad, bal = setir.strip().split()\n        if int(bal) >= 90:\n            print(ad)","verify_stdin":"3\nAysel 95\nMurad 80\nLəman 90","reveal_explanation":"Fayl yazıldıqdan sonra bağlanır, yenidən `\"r\"` rejimində açılıb sətirbəsətir oxunur və `int(bal) >= 90` filtrindən keçənlər çap olunur."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('fe87f44c-f9df-448e-8676-0bdde2d6140d', 'd80d93f2-7ac2-4b11-8b37-e53b6b97a721', 'az', 'quiz', 19, 'Dərs 7.3 üzrə qısa test', '{"display_mode":"inline"}'::jsonb, NULL, '31eaf91b-85a9-4ed9-8bed-4235a60e5274', true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('96ac01aa-d552-4bb7-8972-64825bafdba3', 'd80d93f2-7ac2-4b11-8b37-e53b6b97a721', 'az', 'summary', 20, 'Dərsin Xülasəsi', '{"key_takeaways":["Faylları həmişə `with open(ad, rejim, encoding=\"utf-8\") as f:` ilə aç.","`\"w\"` sıfırdan yazır (köhnəni silir!), `\"a\"` sona əlavə edir, `\"r\"` oxuyur.","`f.write()` sonda `\\n` qoymur; oxuyarkən isə `.strip()` ilə `\\n`-i təmizlə."],"completion_criteria":["Məlumatları fayla yazıb yenidən oxuya bilirəm","`\"w\"` və `\"a\"` rejimlərinin fərqini dəqiq bilirəm"],"next_step_hint":"İstifadəçi rəqəm yerinə hərf yazanda (`ValueError`), 0-a böləndə (`ZeroDivisionError`) və ya fayl tapılmayanda (`FileNotFoundError`) proqramımız çökür! Növbəti dərsdə **Xətaların İdarə Edilməsi (`try / except`) və Sazlama (Debugging)** üsullarını öyrənəcəyik."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('d056380a-4811-48fd-8be4-446774a09df0', '836541dc-2af9-405c-8cce-a08056293b66', 'az', 'paragraph', 1, 'Niyə bu mövzunu öyrənirik?', '{"text":"Real istifadəçilər həmişə gözlənilməz şeylər yazır: yaş yerinə `\"iyirmi\"`, bölən yerinə `0`, fayl adı yerinə mövcud olmayan fayl. Peşəkar proqram belə anda qırmızı xəta ekranı ilə çökməməli — xətanı nəzakətlə tutub (`try / except`) istifadəçiyə aydın mesaj verməlidir.","objectives":["3 xəta növünü (Sintaksis `SyntaxError`, İcra `Runtime Exception`, Məntiq `Logic bug`) fərqləndirmək","Python `Traceback` çıxışında sətir nömrəsini, xəta növünü və səbəbini oxumaq","`try / except ValueError:` və `except ZeroDivisionError:` ilə konkret xətaları tutmaq","Dövr içində `try / except` ilə istifadəçi düzgün ədəd yazana qədər təkrar soruşmaq","Məntiq xətalarını aralıq `print()` izləməsi və sərhəd testləri ilə tapmaq (debugging)"],"prerequisites":["Dərs 2.2: `int()` və `ValueError`","Dərs 4.2–4.3: `while True:` və `break`","Dərs 6.1: funksiyalar"]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('d9b6e182-9a55-4d09-8726-c19d211912e5', '836541dc-2af9-405c-8cce-a08056293b66', 'az', 'heading', 2, NULL, '{"level":2,"text":"try / except nədir və xətalar necə sazlanır (Debugging)?"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('5cab55c2-b335-4ae6-8cfa-99a19b9b065b', '836541dc-2af9-405c-8cce-a08056293b66', 'az', 'paragraph', 3, NULL, '{"text":"**Proqramlaşdırmada 3 cür xəta olur:**\n1) **Sintaksis xətası (`SyntaxError`):** Qrammatika pozulub (məsələn `if`-in sonunda `:` unudulub) — proqram heç işə düşmür.\n2) **İcra xətası / İstisna (`Exception`):** Qrammatika düzdür, amma iş zamanı mümkün olmayan əməliyyat baş verir: `int(\"abc\")` → `ValueError`, `10 / 0` → `ZeroDivisionError`, olmayan açar → `KeyError`.\n3) **Məntiq xətası (`Bug`):** Proqram çökmür, amma düstur və ya şərt səhv yazıldığı üçün yanlış cavab çıxarır.\n\n**`try / except` qoruyucu toru:**\n```python\ntry:\n    x = int(input())\nexcept ValueError:\n    print(\"Zəhmət olmasa rəqəm yazın!\")\n```\nPython əvvəlcə `try` blokunu sınayır. Xəta olmasa `except` atlanır; `ValueError` baş versə proqram çökmür, birbaşa `except` blokuna düşür!"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('489fe9cc-9f55-4251-89fc-037aa30921aa', '836541dc-2af9-405c-8cce-a08056293b66', 'az', 'example', 4, 'Analogiya: sirk akrobatının altındakı qoruyucu tor', '{"scenario":"Akrobat (`try` bloku) ipin üstündə hərəkət edir. Hər şey uğurlu keçsə, tora dəymədən çıxışını bitirir. Əgər ayağı sürüşsə (xəta baş versə), yerə dəyib xəsarət almır — altdakı qoruyucu tora (`except` blokuna) düşür və tamaşa davam edir.","language":"python","walkthrough":"Peşəkar qayda: boş `except:` yazıb bütün xətaları kor-koranə gizlətmək əvəzinə, gözlədiyin konkret xəta adını (`except ValueError:` və ya `except ZeroDivisionError:`) yaz ki, öz kodundakı digər təsadüfi səhvlər (`NameError`) gizli qalmasın."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('620654fc-1efe-4dd9-8e29-2f8b1708f09f', '836541dc-2af9-405c-8cce-a08056293b66', 'az', 'heading', 5, NULL, '{"level":2,"text":"Texniki izah: try / except / else / finally və Debugging addımları"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('97c8d8c8-9158-4468-8761-6b3d86e36410', '836541dc-2af9-405c-8cce-a08056293b66', 'az', 'paragraph', 6, NULL, '{"text":"1) Bir `try` blokunun altında bir neçə fərqli `except` ola bilər (`except ValueError:`, `except ZeroDivisionError:`).\n2) İstəyə görə `else:` bloku yalnız `try`-da **heç bir xəta baş vermədikdə**, `finally:` bloku isə xəta olsa da, olmasa da **həmişə sonda** işləyir.\n3) **Debugging (Sazlama) alqoritmi:**\n   - **Addım 1:** Xəta mesajının (`Traceback`) ən son sətrinə və sətir nömrəsinə (`line N`) bax.\n   - **Addım 2:** Məntiq xətasıdırsa, şübhəli dövr və ya şərtin içinə dəyişənlərin dəyərini göstərən `print(f\"DEBUG: i={i}, cem={cem}\")` əlavə et.\n   - **Addım 3:** Sərhəd dəyərləri (`0`, `1`, mənfi ədəd, boş siyahı) ilə yoxla."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('918572cb-c50e-4d4b-8fdc-c79afe492dbb', '836541dc-2af9-405c-8cce-a08056293b66', 'az', 'code', 7, 'try / except ilə təhlükəsiz bölmə', '{"language":"python","filename":"try_sintaksis.py","code":"def tehlukesiz_bol(a, b):\n    try:\n        return a / b\n    except ZeroDivisionError:\n        return \"Sıfıra bölmək olmaz\"\n\nprint(tehlukesiz_bol(10, 2))\nprint(tehlukesiz_bol(10, 0))","expected_output":"5.0\nSıfıra bölmək olmaz"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('33b5af97-63af-46db-880f-9137b4420431', '836541dc-2af9-405c-8cce-a08056293b66', 'az', 'code', 8, 'Nümunə 1: bir neçə fərqli xətanı ayrı-ayrı tutmaq', '{"language":"python","filename":"multi_except.py","code":"def hesabla(metn_a, metn_b):\n    try:\n        a = int(metn_a)\n        b = int(metn_b)\n        return f\"Nəticə: {a // b}\"\n    except ValueError:\n        return \"Xəta: ədəd daxil edilməyib\"\n    except ZeroDivisionError:\n        return \"Xəta: sıfıra bölmə\"\n\nprint(hesabla(\"20\", \"4\"))\nprint(hesabla(\"iyirmi\", \"4\"))\nprint(hesabla(\"20\", \"0\"))","expected_output":"Nəticə: 5\nXəta: ədəd daxil edilməyib\nXəta: sıfıra bölmə"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('d36f3244-af82-4d26-88bf-b28786dee752', '836541dc-2af9-405c-8cce-a08056293b66', 'az', 'explanation', 9, 'Sətir-sətir izah və İcra addımları', '{"text":"Eyni funksiya həm düzgün girişi, həm hərf yazılmasını (`ValueError`), həm də 0-a bölməni (`ZeroDivisionError`) çöküb dayanmadan idarə edir.","steps":[{"line":11,"note":"`\"20\"` və `\"4\"` → xəta yoxdur, `Nəticə: 5`."},{"line":12,"note":"`int(\"iyirmi\")` `ValueError` verir → 1-ci `except` işləyir."},{"line":13,"note":"`20 // 0` `ZeroDivisionError` verir → 2-ci `except` işləyir."}]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('30b28e32-84c5-487d-8dea-3101acdedb5c', '836541dc-2af9-405c-8cce-a08056293b66', 'az', 'code', 10, 'Nümunə 2: düzgün ədəd yazılana qədər soruşan dövr', '{"language":"python","filename":"input_retry.py","code":"while True:\n    s = input()\n    try:\n        yas = int(s)\n        break\n    except ValueError:\n        print(\"Yanlışdır, rəqəm yazın\")\nprint(\"Qəbul edildi:\", yas)","expected_output":"abc\nYanlışdır, rəqəm yazın\n20.5\nYanlışdır, rəqəm yazın\n19\nQəbul edildi: 19","verify_stdin":"abc\n20.5\n19"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('227b01d3-bf75-4d96-8f9b-d7b0c6b1560f', '836541dc-2af9-405c-8cce-a08056293b66', 'az', 'explanation', 11, 'Sətir-sətir izah və İcra addımları', '{"text":"İstifadəçi `\"abc\"` və `\"20.5\"` yazanda proqram çökmür, xəbərdarlıq edib yenidən soruşur; `\"19\"` yazanda `break` ilə çıxır.","steps":[{"line":4,"note":"`int(\"abc\")` xəta verdiyi üçün `break` sətrinə çatmır, birbaşa `except`-ə düşür."},{"line":5,"note":"`int(\"19\")` uğurlu olduqda növbəti sətir olan `break` dövrü dayandırır."}]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('c1b97166-ff06-46fb-89a4-da0c8141d7c1', '836541dc-2af9-405c-8cce-a08056293b66', 'az', 'warning', 12, 'Xəta 1: sıfıra bölməni qorumamaq (ZeroDivisionError)', '{"text":"İstifadəçidən gələn bölən `0` olduqda qorunmamış bölmə proqramı çökdürür.","common_mistake":"a = 10\nb = 0\nprint(a / b)","why_it_happens":"Riyaziyyatda və Python-da ədədi 0-a bölmək təyin olunmayıb və `ZeroDivisionError: division by zero` qaldırır.","corrected_code":"a = 10\nb = 0\ntry:\n    print(a / b)\nexcept ZeroDivisionError:\n    print(\"Sıfıra bölmək olmaz\")","expected_error":"ZeroDivisionError"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('131d0478-0030-4d82-8b6e-753a46525525', '836541dc-2af9-405c-8cce-a08056293b66', 'az', 'warning', 13, 'Xəta 2: məntiq xətası — ortalamanı dövrün İÇİNDƏ bölmək', '{"text":"Proqram çökmür, amma `cem / len(a)` dövrün içində hər addımda və ya yanlış dəyişənlə hesablanır.","common_mistake":"a = [10, 20, 30]\ncem = 0\nfor x in a:\n    cem = x\nprint(cem / len(a))","why_it_happens":"`cem = cem + x` əvəzinə `cem = x` yazılıb; nəticədə `cem` yalnız sonuncu elementi (`30`) saxlayır və orta `20.0` əvəzinə `10.0` çıxır.","corrected_code":"a = [10, 20, 30]\ncem = 0\nfor x in a:\n    cem = cem + x\nprint(cem / len(a))"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('e89f324c-d003-4d82-82fd-de61af40d581', '836541dc-2af9-405c-8cce-a08056293b66', 'az', 'exercise', 14, 'Praktik Tapşırıq: Təhlükəsiz tam ədəd oxuyucu', '{"display_mode":"inline"}'::jsonb, 'dee686a4-6b3c-443a-8bfa-d602454caa6c', NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('d50f1a3b-defa-40b1-8fd8-c44fd5801d23', '836541dc-2af9-405c-8cce-a08056293b66', 'az', 'explanation', 15, 'Həll və izah: Təhlükəsiz tam ədəd oxuyucu', '{"text":"Əvvəlcə tapşırığı özün həll etməyə çalış. Ancaq ilişəndə və ya yoxlamaq istəyəndə aşağıdakı həllə bax.","language":"python","reveal_title":"Həlli və izahı göstər","reveal_code":"s = input()\ntry:\n    x = int(s)\n    print(x * x)\nexcept ValueError:\n    print(\"Ədəd deyil\")","reveal_explanation":"`int(s)` uğurlu keçdikdə `x * x` çap olunur, `ValueError` qalxdıqda isə `except` bloku `\"Ədəd deyil\"` çap edir.","verify_stdin":"7"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('f8dc8d30-5d5c-479e-8fce-51218e0b11ed', '836541dc-2af9-405c-8cce-a08056293b66', 'az', 'exercise', 16, 'Praktik Tapşırıq: Qarışıq siyahıdan yalnız yararlı ədədləri topla (Modul 7 Layihəsi)', '{"display_mode":"inline"}'::jsonb, 'ac17849a-1f9d-4afa-8eae-688f33e3701f', NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('50156786-07eb-4459-8aab-56d0a47e64c2', '836541dc-2af9-405c-8cce-a08056293b66', 'az', 'explanation', 17, 'Həll və izah: Qarışıq siyahıdan yalnız yararlı ədədləri topla (Modul 7 Layihəsi)', '{"text":"Əvvəlcə tapşırığı özün həll etməyə çalış. Ancaq ilişəndə və ya yoxlamaq istəyəndə aşağıdakı həllə bax.","language":"python","reveal_title":"Həlli və izahı göstər","reveal_code":"hisseler = input().split()\ncem = 0\nxetali = 0\nfor h in hisseler:\n    try:\n        cem = cem + int(h)\n    except ValueError:\n        xetali = xetali + 1\nprint(f\"Cəm: {cem}, Xətalı: {xetali}\")","reveal_explanation":"Dövr hər `h` sözünü `try` içində `int(h)` ilə çevirir. Rəqəmdirsə `cem`-ə toplanır, deyilsə `ValueError` tutulur və proqram çökmədən `xetali` sayğacı 1 artır.","verify_stdin":"10 xəta 25 yox 5"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('4492cd91-fed0-45a7-89f7-ff5db1f3b8b6', '836541dc-2af9-405c-8cce-a08056293b66', 'az', 'explanation', 18, 'Çətinlik: Səhv kodu sazla (Debug et) — təhlükəsiz kalkulyator', '{"text":"Bir sətirdə `<a_ədədi> <əməl> <b_ədədi>` verilir (məsələn `20 / 4`, `10 / 0`, `abc + 5`). Əməl `+`, `-`, `*` və ya `/` ola bilər. Əgər `a` və ya `b` tam ədəd deyilsə `Xəta: ədəd deyil`, əgər `0`-a bölmə cəhdi varsa `Xəta: sıfıra bölmə`, əks halda nəticəni (`/` üçün `a / b`) çap et.","language":"python","reveal_title":"Əvvəlcə özün cəhd et — Nümunə həlli və izahı göstər","reveal_code":"h = input().split()\ntry:\n    a = int(h[0])\n    emel = h[1]\n    b = int(h[2])\n    if emel == \"+\":\n        print(a + b)\n    elif emel == \"-\":\n        print(a - b)\n    elif emel == \"*\":\n        print(a * b)\n    elif emel == \"/\":\n        print(a / b)\nexcept ValueError:\n    print(\"Xəta: ədəd deyil\")\nexcept ZeroDivisionError:\n    print(\"Xəta: sıfıra bölmə\")","verify_stdin":"10 / 0","reveal_explanation":"İki ayrı `except` bloku həm `int()` çevirmə xətasını (`ValueError`), həm də `a / b` sıfıra bölmə xətasını (`ZeroDivisionError`) dəqiq ayırır."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('f12068df-2e2c-4d9f-8f7e-f7a6f0f3fb53', '836541dc-2af9-405c-8cce-a08056293b66', 'az', 'quiz', 19, 'Dərs 7.4 üzrə qısa test', '{"display_mode":"inline"}'::jsonb, NULL, '4ce5ef36-d76f-4c16-8ea5-d78d7b6eb1c4', true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('2592f3a6-8e2b-4dbd-8e3e-4f2424a2af67', '836541dc-2af9-405c-8cce-a08056293b66', 'az', 'summary', 20, 'Dərsin Xülasəsi', '{"key_takeaways":["`try / except` gözlənilən icra xətalarını (`ValueError`, `ZeroDivisionError`, `FileNotFoundError`) tutub proqramın çökməsinin qarşısını alır.","Həmişə konkret istisna növünü (`except ValueError:`) göstər.","Məntiq xətalarını tapmaq üçün aralıq dəyişənləri izlə və sərhəd hallarını test et."],"completion_criteria":["`try / except` ilə istifadəçi daxiletməsini və bölmə əməliyyatını qoruya bilirəm","`Traceback` xəta mesajını oxuyub səhvin hansı sətirdə və niyə baş verdiyini tapıram"],"next_step_hint":"Təbriklər, Modul 7 tamamlandı! Artıq bütün təməl alətlərə sahibsən. Növbəti modulda (Modul 8) proqramçı kimi düşünməyin zirvəsi olan **Əsas Alqoritmləri (axtarış, sıralama, iki göstərici)** və **Obyekt-Yönümlü Proqramlaşdırmanı (OOP: `class`, `object`, `__init__`, irsiyyət)** öyrənəcəyik."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('fad17a61-b84d-49e2-8e34-48fc7595e03e', 'cc7ef8e3-7799-4b19-863e-bc37351d1ed7', 'az', 'paragraph', 1, 'Niyə bu mövzunu öyrənirik?', '{"text":"10 elementli siyahıda axtarış etmək üçün istənilən kod saniyənin milyonda birində işləyir. Bəs siyahıda 1 milyon müştəri varsa? Tək-tək əvvəldən axıra baxsan (`xətti axtarış`), 1.000.000 addım lazım olar; amma siyahı sıralıdırsa və ortadan bölərək axtarsan (`ikilik axtarış`), cəmi **20 addıma** taparsan! Yaxşı proqramçı təkcə işləyən kod yox, ağıllı alqoritm quran insandır.","objectives":["4 addımlı məsələ həlli planını (Anla → Kiçik nümunə ilə əllə həll et → Alqoritm qur → Sərhəd hallarını yoxla) tətbiq etmək","Xətti axtarış (`linear search`) funksiyasını yazmaq və neçə addım atdığını hesablamaq","Sıralı siyahıda İkilik axtarış (`binary search`) alqoritmini `sol` və `sag` göstəriciləri ilə yazmaq","Xətti ($N$ addım) və ikilik ($\\log_2 N$ addım) axtarışın sürət fərqini izah etmək"],"prerequisites":["Dərs 4.1–4.4: `for`, `while` və iç-içə dövrlər","Dərs 5.1–5.2: siyahılar və indekslər","Dərs 6.1: funksiyalar və `return`"]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('4427682f-d9aa-4c4f-86cd-5931f226d1e2', 'cc7ef8e3-7799-4b19-863e-bc37351d1ed7', 'az', 'heading', 2, NULL, '{"level":2,"text":"Xətti axtarış vs. İkilik (Binary) axtarış"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('d851c1c8-70d4-4726-803f-cfcfa08ef576', 'cc7ef8e3-7799-4b19-863e-bc37351d1ed7', 'az', 'paragraph', 3, NULL, '{"text":"**1) Xətti axtarış (Linear Search):** Siyahının 0-cı elementindən başlayıb axtardığımız dəyəri tapana qədər bir-bir sağa gedirik. Siyahı qarışıq (sırasız) olduqda yeganə yol budur. Ən pis halda $N$ elementin hamısına baxırıq.\n\n**2) İkilik axtarış (Binary Search):** Yalnız **SIRALI** siyahıda işləyir! Dərs 4.5-dəki \"Gizli ədədi tap\" oyununu xatırla: 1..100 arasında ədəd tapmaq üçün həmişə tam **ortanı** (`50`) deyirsən. `\"Çox kiçik\"` deyilirsə sol yarını, `\"Çox böyük\"` deyilirsə sağ yarını bir həmlədə tullayırsan! Hər addımda axtarış sahəsi 2 dəfə kiçilir (`sol = orta + 1` və ya `sag = orta - 1`)."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('013f69b5-aa7b-4497-8b35-d8706fbc779a', 'cc7ef8e3-7799-4b19-863e-bc37351d1ed7', 'az', 'example', 4, 'Analogiya: qalın lüğətdə söz axtarmaq', '{"scenario":"1000 səhifəlik kağız lüğətdə `\"Python\"` sözünü axtaranda 1-ci səhifədən başlayıb tək-tək vərəqləmirsən (xətti axtarış). Kitabı təxminən ortadan açırsan (`500-cü səhifə, \"M\"` hərfi). `\"P\"` hərfi `\"M\"`-dən sonra gəldiyi üçün ilk 500 səhifəni bir anda kənara qoyub qalan hissənin ortasını açırsan (ikilik axtarış).","language":"python","walkthrough":"Texniki şərt: İkilik axtarış yalnız elementlər artan (və ya azalan) sıra ilə düzüldükdə doğru işləyir. Sırasız siyahıda ortadakı elementə baxıb sağ və ya sol tərəfi atmaq mümkün deyil."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('9a2456a0-e0d1-4f0e-8b7d-ec9555ae7e07', 'cc7ef8e3-7799-4b19-863e-bc37351d1ed7', 'az', 'heading', 5, NULL, '{"level":2,"text":"Texniki izah: sol, sag, orta göstəriciləri"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('77823a72-aa9c-4feb-875e-456cd2c1e36d', 'cc7ef8e3-7799-4b19-863e-bc37351d1ed7', 'az', 'paragraph', 6, NULL, '{"text":"İkilik axtarışda iki indeks saxlayırıq: `sol = 0` və `sag = len(a) - 1`.\n`while sol <= sag:` dövründə:\n1) Orta indeks: `orta = (sol + sag) // 2`.\n2) `if a[orta] == hedef:` → tapıldı, `return orta`.\n3) `elif a[orta] < hedef:` → hədəf sağ tərəfdədir, `sol = orta + 1`.\n4) `else:` → hədəf sol tərəfdədir, `sag = orta - 1`.\nDövr bitibsə və tapılmayıbsa `return -1`."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('d17a00cb-7f1b-4c57-85f3-db28adb83a7f', 'cc7ef8e3-7799-4b19-863e-bc37351d1ed7', 'az', 'code', 7, 'İkilik axtarış (Binary Search) funksiyası', '{"language":"python","filename":"binary_search.py","code":"def ikilik_axtar(a, hedef):\n    sol = 0\n    sag = len(a) - 1\n    while sol <= sag:\n        orta = (sol + sag) // 2\n        if a[orta] == hedef:\n            return orta\n        elif a[orta] < hedef:\n            sol = orta + 1\n        else:\n            sag = orta - 1\n    return -1\n\nededler = [10, 20, 35, 50, 75, 90]\nprint(\"75-in indeksi:\", ikilik_axtar(ededler, 75))\nprint(\"40-ın indeksi:\", ikilik_axtar(ededler, 40))","expected_output":"75-in indeksi: 4\n40-ın indeksi: -1"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('150b56de-ec41-4020-8593-0222ac2c903f', 'cc7ef8e3-7799-4b19-863e-bc37351d1ed7', 'az', 'code', 8, 'Nümunə 1: xətti və ikilik axtarışın addım sayını müqayisə etmək', '{"language":"python","filename":"addim_muqayise.py","code":"def ikilik_addim_sayi(a, hedef):\n    sol = 0\n    sag = len(a) - 1\n    addim = 0\n    while sol <= sag:\n        addim = addim + 1\n        orta = (sol + sag) // 2\n        if a[orta] == hedef:\n            return addim\n        elif a[orta] < hedef:\n            sol = orta + 1\n        else:\n            sag = orta - 1\n    return addim\n\na = list(range(1, 1025))\nprint(\"1024 elementdə 1024-ü tapmaq (ikilik):\", ikilik_addim_sayi(a, 1024), \"addım\")","expected_output":"1024 elementdə 1024-ü tapmaq (ikilik): 11 addım"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('ff08987a-268b-4737-8411-8f2de902efbc', 'cc7ef8e3-7799-4b19-863e-bc37351d1ed7', 'az', 'explanation', 9, 'Sətir-sətir izah və İcra addımları', '{"text":"1024 elementli siyahının ən sonundakı ədədi xətti axtarış 1024 addıma, ikilik axtarış isə cəmi 11 addıma tapır!","steps":[{"line":16,"note":"`list(range(1, 1025))` 1-dən 1024-ə qədər sıralı siyahı qurur."},{"line":17,"note":"Hər addımda siyahı yarıya bölündüyü üçün $2^{10} = 1024$ üzrə 11 yoxlama kifayət edir."}]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('accb7726-9962-4b1a-8875-f32458fdf365', 'cc7ef8e3-7799-4b19-863e-bc37351d1ed7', 'az', 'code', 10, 'Nümunə 2: seçmə sıralaması (Selection Sort) — sıralama necə işləyir?', '{"language":"python","filename":"selection_sort.py","code":"a = [29, 10, 14, 37]\nn = len(a)\nfor i in range(n):\n    min_ind = i\n    for j in range(i + 1, n):\n        if a[j] < a[min_ind]:\n            min_ind = j\n    a[i], a[min_ind] = a[min_ind], a[i]\nprint(\"Sıralanmış:\", a)","expected_output":"Sıralanmış: [10, 14, 29, 37]"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('362de809-326b-41e5-8801-d73dabf2a15d', 'cc7ef8e3-7799-4b19-863e-bc37351d1ed7', 'az', 'explanation', 11, 'Sətir-sətir izah və İcra addımları', '{"text":"Hər `i` addımında qalan hissədəki ən kiçik elementin indeksini (`min_ind`) tapıb `i`-ci yerə qoyuruq.","steps":[{"line":4,"note":"`i = 0`: qalan hissədə ən kiçik `10`-dur (`min_ind = 1`), `29` ilə `10` yer dəyişir: `[10, 29, 14, 37]`."},{"line":8,"note":"`i = 1`: qalan hissədə ən kiçik `14`-dür, `29` ilə yer dəyişir: `[10, 14, 29, 37]`."}]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('d842f3b8-56da-4829-8f3a-394babdb77ad', 'cc7ef8e3-7799-4b19-863e-bc37351d1ed7', 'az', 'warning', 12, 'Xəta 1: ikilik axtarışı sırasız siyahıda işlətmək', '{"text":"Siyahı sıralı deyilsə ikilik axtarış yanlış tərəfi atır və mövcud elementi tapmır (`-1` qaytarır).","common_mistake":"a = [50, 10, 40, 20]\nsol, sag = 0, len(a) - 1\norta = (sol + sag) // 2\nprint(\"Orta:\", a[orta])","why_it_happens":"Sırasız siyahıda ortadakı `10`-a baxıb `50`-nin sağda olduğunu düşünmək səhvdir, çünki `50` 0-cı indeksdədir. Əvvəl `a = sorted(a)` lazımdır.","corrected_code":"a = sorted([50, 10, 40, 20])\nsol, sag = 0, len(a) - 1\norta = (sol + sag) // 2\nprint(\"Sıralıda orta:\", a[orta])"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('01cc12c2-6fc6-4681-84b3-f95dd1d69b31', 'cc7ef8e3-7799-4b19-863e-bc37351d1ed7', 'az', 'warning', 13, 'Xəta 2: ikilik axtarışda sol = orta yazmaq (sonsuz dövr təhlükəsi)', '{"text":"`sol = orta + 1` əvəzinə `sol = orta` yazdıqda aralıq kiçilmir.","common_mistake":"sol = 0\nsag = 1\norta = (sol + sag) // 2\nsol = orta\nprint(\"sol dəyişmədi:\", sol)","why_it_happens":"`sol = 0, sag = 1` olduqda `(0 + 1) // 2 = 0` verir. `sol = orta` yazsaq `sol` yenə `0` qalır! `a[orta]` artıq yoxlandığı üçün mütləq `orta + 1` və ya `orta - 1` yazılmalıdır.","corrected_code":"sol = 0\nsag = 1\norta = (sol + sag) // 2\nsol = orta + 1\nprint(\"sol irəlilədi:\", sol)"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('2cbad4ce-a118-4010-80cc-626dd8161a69', 'cc7ef8e3-7799-4b19-863e-bc37351d1ed7', 'az', 'exercise', 14, 'Praktik Tapşırıq: Xətti axtarış: hədəfin ilk indeksini tap', '{"display_mode":"inline"}'::jsonb, '5835ae91-0ea2-4068-8089-e1f5f0c1f2fb', NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('f3a94af8-57c4-4591-88ab-cb29a51fa4fa', 'cc7ef8e3-7799-4b19-863e-bc37351d1ed7', 'az', 'explanation', 15, 'Həll və izah: Xətti axtarış: hədəfin ilk indeksini tap', '{"text":"Əvvəlcə tapşırığı özün həll etməyə çalış. Ancaq ilişəndə və ya yoxlamaq istəyəndə aşağıdakı həllə bax.","language":"python","reveal_title":"Həlli və izahı göstər","reveal_code":"def xetti_axtar(siyahi, hedef):\n    for i in range(len(siyahi)):\n        if siyahi[i] == hedef:\n            return i\n    return -1\n\na = [int(h) for h in input().split()]\nhedef = int(input())\nprint(xetti_axtar(a, hedef))","reveal_explanation":"`range(len(siyahi))` indeksləri 0-dan sona qədər verir. Uyğunluq tapılan kimi `return i` funksiyanı bitirir; dövr bitənə qədər tapılmasa `return -1` işləyir.","verify_stdin":"10 50 30 50\n50"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('d87562d5-a66d-4604-8218-c9f144be0815', 'cc7ef8e3-7799-4b19-863e-bc37351d1ed7', 'az', 'exercise', 16, 'Praktik Tapşırıq: İkilik axtarışda neçə yoxlama addımı atıldı?', '{"display_mode":"inline"}'::jsonb, 'a83e7981-d6ce-4aa6-8aae-d1ed67e57d33', NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('845fff78-2283-4d36-8e2a-04486ea11014', 'cc7ef8e3-7799-4b19-863e-bc37351d1ed7', 'az', 'explanation', 17, 'Həll və izah: İkilik axtarışda neçə yoxlama addımı atıldı?', '{"text":"Əvvəlcə tapşırığı özün həll etməyə çalış. Ancaq ilişəndə və ya yoxlamaq istəyəndə aşağıdakı həllə bax.","language":"python","reveal_title":"Həlli və izahı göstər","reveal_code":"a = [int(h) for h in input().split()]\nhedef = int(input())\nsol = 0\nsag = len(a) - 1\naddim = 0\ntapilan = -1\nwhile sol <= sag:\n    addim = addim + 1\n    orta = (sol + sag) // 2\n    if a[orta] == hedef:\n        tapilan = orta\n        break\n    elif a[orta] < hedef:\n        sol = orta + 1\n    else:\n        sag = orta - 1\nprint(tapilan, addim)","reveal_explanation":"Hər `while sol <= sag:` təkrarında `orta` hesablanmazdan əvvəl `addim` 1 artırılır. Tapıldıqda `tapilan = orta` qoyulub `break` edilir.","verify_stdin":"10 20 30 40 50\n30"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('66914773-b6c3-42e3-8695-852e57dbcc19', 'cc7ef8e3-7799-4b19-863e-bc37351d1ed7', 'az', 'explanation', 18, 'Çətinlik: Sıralı siyahıda cəmi hədəf olan iki ədəd (İki göstərici alqoritmi)', '{"text":"Artan sıralı siyahı (1-ci sətir) və `hedef` cəm (2-ci sətir) verilir. İç-içə dövr İŞLƏTMƏDƏN, `sol = 0` və `sag = len(a) - 1` iki göstəricisi ilə `a[sol] + a[sag] == hedef` olan cütlüyü tap: cəm hədəfdən kiçikdirsə `sol`-u 1 artır, böyükdürsə `sag`-ı 1 azalt! Tapıldıqda `<a[sol]> <a[sag]>` çap et, yoxdursa `Yoxdur` çap et.","language":"python","reveal_title":"Əvvəlcə özün cəhd et — Nümunə həlli və izahı göstər","reveal_code":"a = [int(h) for h in input().split()]\nhedef = int(input())\nsol = 0\nsag = len(a) - 1\ntapildi = False\nwhile sol < sag:\n    cem = a[sol] + a[sag]\n    if cem == hedef:\n        print(a[sol], a[sag])\n        tapildi = True\n        break\n    elif cem < hedef:\n        sol = sol + 1\n    else:\n        sag = sag - 1\nif not tapildi:\n    print(\"Yoxdur\")","verify_stdin":"2 4 7 11 15\n15","reveal_explanation":"Siyahı sıralı olduğu üçün cəm kiçikdirsə onu böyütməyin yeganə yolu `sol` göstəricisini sağa çəkməkdir; böyükdürsə `sag` göstəricisini sola çəkirik. Bu üsul $N^2$ əvəzinə cəmi $N$ addıma işləyir!"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('b3b58069-0ca9-4b76-8fcd-c2be6c22eaa2', 'cc7ef8e3-7799-4b19-863e-bc37351d1ed7', 'az', 'quiz', 19, 'Dərs 8.1 üzrə qısa test', '{"display_mode":"inline"}'::jsonb, NULL, '007728e2-178e-4a1e-80c0-17ff8e48bd61', true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('27bff3a4-fd6b-4582-800e-8fa8bf2e3ca1', 'cc7ef8e3-7799-4b19-863e-bc37351d1ed7', 'az', 'summary', 20, 'Dərsin Xülasəsi', '{"key_takeaways":["Xətti axtarış istənilən siyahıda işləyir ($N$ addım); İkilik axtarış yalnız sıralı siyahıda işləyir və hər addımda sahəni yarıya bölür ($\\log_2 N$ addım).","Kod yazmazdan əvvəl məsələni kiçik nümunə üzərində kağızda əllə həll et və sərhəd hallarını yoxla."],"completion_criteria":["Xətti və ikilik axtarış funksiyalarını sıfırdan yaza bilirəm","İkilik axtarışın niyə sıralı siyahı tələb etdiyini izah edə bilirəm"],"next_step_hint":"İndiyə qədər məlumatları (lüğət, siyahı) bir yerdə, onlarla işləyən funksiyaları isə başqa yerdə saxlayırdıq. Növbəti dərsdə məlumatı və davranışı vahid bir qəlibdə birləşdirən **Obyekt-Yönümlü Proqramlaşdırmaya (OOP: `class`, `object`, `__init__`, `self`)** qədəm qoyuruq!"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('2bb2b4a5-c01c-48b8-8bd1-99a83651db8a', 'af185990-e820-4be7-8bcd-d027d6f01b3a', 'az', 'paragraph', 1, 'Niyə bu mövzunu öyrənirik?', '{"text":"Böyük oyunlarda, bank sistemlərində və veb tətbiqlərdə `Tələbə`, `BankHesabı`, `Sifariş`, `Oyunçu` kimi varlıqlar olur. Hər `BankHesabı`-nın öz məlumatları (**atributları**: `sahib`, `balans`) və öz hərəkətləri (**metodları**: `pul_yatir()`, `pul_cek()`) var. Məlumatı və onun funksiyalarını tək bir səliqəli qəlibdə birləşdirməyə **Obyekt-Yönümlü Proqramlaşdırma (OOP)** deyilir.","objectives":["**Sinif (`class`)** (çertyoj/qəlib) ilə **Obyekt (`instance`)** (həmin qəlibdən yaradılmış konkret nümunə) fərqini izah etmək","`__init__(self, ...)` konstruktoru ilə obyektə başlanğıc atributlar (`self.ad = ad`) vermək","`self` parametrinin nə üçün lazım olduğunu (\"hazırkı obyektin özü\") anlamaq","Sinfin içində metodlar yazıb obyekt üzərindən (`hesab.pul_yatir(50)`) çağırmaq"],"prerequisites":["Dərs 5.4: lüğətlər","Dərs 6.1–6.2: funksiyalar, parametrlər və `return`"]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('f11aece8-71eb-4924-809b-5b7f1546e466', 'af185990-e820-4be7-8bcd-d027d6f01b3a', 'az', 'heading', 2, NULL, '{"level":2,"text":"Sinif (class), Obyekt, __init__ və self nədir?"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('9cc8910b-0d5c-43f0-8627-403ab86ee139', 'af185990-e820-4be7-8bcd-d027d6f01b3a', 'az', 'paragraph', 3, NULL, '{"text":"- **Sinif (`class`):** Peçenye qəlibi və ya evin memarlıq çertyojudur. Məsələn, `class Telebe:` \"hər tələbənin adı və balı olacaq\" qaydasını təyin edir.\n- **Obyekt (`object` / `instance`):** Həmin qəlibdən bişirilmiş konkret peçenyedir (`t1 = Telebe(\"Aysel\", 95)` və `t2 = Telebe(\"Murad\", 82)`). Bir qəlibdən yüzlərlə müstəqil obyekt yaratmaq olar.\n- **`__init__` (Konstruktor):** Obyekt yaradılan anda (`Telebe(...)` çağırılanda) Python tərəfindən avtomatik işə salınan başlanğıc quraşdırma funksiyasıdır.\n- **`self`:** \"Həmin obyektin özü\" deməkdir! `t1` yaradılanda `self.ad = \"Aysel\"` məlumatı `t1`-in içinə, `t2` yaradılanda isə `t2`-nin içinə yazır ki, obyektlər bir-birinə qarışmasın.\n- **Atribut və Metod:** Obyektin içindəki dəyişənə **atribut** (`t1.ad`), sinfin içindəki funksiyaya isə **metod** (`t1.melumat_ver()`) deyilir."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('b2206667-6276-4fab-89a8-e7194dc55671', 'af185990-e820-4be7-8bcd-d027d6f01b3a', 'az', 'example', 4, 'Analogiya: avtomobil zavodundakı çertyoj (class) və yoldakı maşınlar (objects)', '{"scenario":"Mühəndisin çəkdiyi çertyoj (`class Avtomobil`) sinifdir — çertyojun özünə minib sürmək olmaz! Zavod həmin çertyoj əsasında göy rəngli bir maşın (`m1 = Avtomobil(\"Göy\")`) və qırmızı rəngli ikinci maşın (`m2 = Avtomobil(\"Qırmızı\")`) istehsal edir. Bunlar obyektlərdir. `m1.suretlendir(20)` yalnız göy maşının sürətini artırır, qırmızı maşın dayanmış qalır (`self` məhz hansı maşının qaz pedalına basıldığını bildirir).","language":"python","walkthrough":"Adlandırma qaydası (PEP 8): dəyişən və funksiyalar `snake_case` ilə yazılırdısa, sinif adları həmişə Böyük Hərflə (**`PascalCase`**) yazılır: `class BankHesabi:`, `class Telebe:`."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('1fc527af-1432-4954-88f4-31c21eece9aa', 'af185990-e820-4be7-8bcd-d027d6f01b3a', 'az', 'heading', 5, NULL, '{"level":2,"text":"Texniki izah: __init__ və metod çağırışı necə işləyir?"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('b3748021-583b-4166-8bf8-e3ffa261e581', 'af185990-e820-4be7-8bcd-d027d6f01b3a', 'az', 'paragraph', 6, NULL, '{"text":"1) `t1 = Telebe(\"Aysel\", 95)` yazdıqda Python yaddaşda yeni boş obyekt yaradır və onu birinci arqument (`self`) kimi `__init__(self, \"Aysel\", 95)` metoduna ötürür.\n2) Sinfin içindəki hər adi metodun **birinci parametri mütləq `self`** olmalıdır (`def melumat(self):`), amma metodu çağıranda `t1.melumat()` yazırıq — `self`-i Python mötərizənin içinə özü avtomatik qoyur!\n3) Metodun içində həmin obyektin atributuna çatmaq üçün həmişə `self.atribut_adi` yazılır (sadəcə `atribut_adi` yazsan `NameError` olar)."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('b43c692c-f45d-48cd-85ba-b5bb53c92169', 'af185990-e820-4be7-8bcd-d027d6f01b3a', 'az', 'code', 7, 'Sinif və Obyekt sintaksisi', '{"language":"python","filename":"oop_sintaksis.py","code":"class Telebe:\n    def __init__(self, ad, bal):\n        self.ad = ad\n        self.bal = bal\n\n    def kecdimi(self):\n        return self.bal >= 51\n\nt1 = Telebe(\"Aysel\", 95)\nt2 = Telebe(\"Murad\", 40)\nprint(t1.ad, t1.kecdimi())\nprint(t2.ad, t2.kecdimi())","expected_output":"Aysel True\nMurad False"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('5d3d338b-fa4b-42c4-8eb2-a77d20769488', 'af185990-e820-4be7-8bcd-d027d6f01b3a', 'az', 'code', 8, 'Nümunə 1: iki müstəqil obyekt yaratmaq və atributlarını dəyişmək', '{"language":"python","filename":"iki_obyekt.py","code":"class Oyunçu:\n    def __init__(self, ad):\n        self.ad = ad\n        self.xal = 0\n\n    def xal_qazan(self, miqdar):\n        self.xal = self.xal + miqdar\n\np1 = Oyunçu(\"Aysel\")\np2 = Oyunçu(\"Orxan\")\np1.xal_qazan(10)\np1.xal_qazan(5)\np2.xal_qazan(20)\nprint(f\"{p1.ad}: {p1.xal}\")\nprint(f\"{p2.ad}: {p2.xal}\")","expected_output":"Aysel: 15\nOrxan: 20"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('b2874175-9ddd-4333-8a05-b1599c26bb6d', 'af185990-e820-4be7-8bcd-d027d6f01b3a', 'az', 'explanation', 9, 'Sətir-sətir izah və İcra addımları', '{"text":"`p1` və `p2` eyni `Oyunçu` sinfindən yaradılsa da, hər birinin öz `self.xal` yaddaşı var.","steps":[{"line":9,"note":"`p1` yaradılır: `p1.ad = \"Aysel\"`, `p1.xal = 0`."},{"line":11,"note":"`p1.xal_qazan(10)` çağırılanda `self` → `p1` olur, yalnız `p1.xal` 10-a qalxır."},{"line":13,"note":"`p2.xal_qazan(20)` çağırılanda `self` → `p2` olur."}]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('b28d18dc-51bd-4ada-86d1-7c645e9ccb8e', 'af185990-e820-4be7-8bcd-d027d6f01b3a', 'az', 'code', 10, 'Nümunə 2: obyektlər siyahısı ilə işləmək', '{"language":"python","filename":"obyekt_siyahisi.py","code":"class Mehsul:\n    def __init__(self, ad, qiymet, say):\n        self.ad = ad\n        self.qiymet = qiymet\n        self.say = say\n\n    def umumi_deyer(self):\n        return self.qiymet * self.say\n\nsebet = [Mehsul(\"Kitab\", 10, 2), Mehsul(\"Qələm\", 2, 5)]\ncem = 0\nfor m in sebet:\n    cem = cem + m.umumi_deyer()\nprint(\"Səbət cəmi:\", cem)","expected_output":"Səbət cəmi: 30"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('299b358b-bfb2-4d76-888e-6a31f949a25f', 'af185990-e820-4be7-8bcd-d027d6f01b3a', 'az', 'explanation', 11, 'Sətir-sətir izah və İcra addımları', '{"text":"Obyektləri adi ədəd və ya lüğət kimi siyahının içinə qoyub `for` dövrü ilə gəzə bilirik.","steps":[{"line":10,"note":"`sebet` siyahısında 2 ədəd `Mehsul` obyekti saxlanılır."},{"line":13,"note":"Hər `m` obyekti öz `m.umumi_deyer()` metodunu hesablayır (`20` və `10`)."}]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('07ff57c1-a18a-4089-82bf-dc6bb1c06aa2', 'af185990-e820-4be7-8bcd-d027d6f01b3a', 'az', 'warning', 12, 'Xəta 1: metodun içində self. yazmağı unutmaq (NameError)', '{"text":"Metodun içində atributa `self.ad` əvəzinə sadəcə `ad` kimi müraciət etmək.","common_mistake":"class Telebe:\n    def __init__(self, ad):\n        self.ad = ad\n    def salam(self):\n        return f\"Salam, {ad}\"\nt = Telebe(\"Aysel\")\nprint(t.salam())","why_it_happens":"`ad` yalnız `__init__` metodunun lokal parametri idi. `salam` metodunda həmin obyektin atributunu oxumaq üçün `self.ad` yazılmalıdır.","corrected_code":"class Telebe:\n    def __init__(self, ad):\n        self.ad = ad\n    def salam(self):\n        return f\"Salam, {self.ad}\"\nt = Telebe(\"Aysel\")\nprint(t.salam())","expected_error":"NameError"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('90f9e931-e79b-48ec-853a-f1e402fc69a1', 'af185990-e820-4be7-8bcd-d027d6f01b3a', 'az', 'warning', 13, 'Xəta 2: metodun başlığında self parametrini unutmaq (TypeError)', '{"text":"`def salam():` yazıb `t.salam()` çağıranda Python obyekti 1-ci arqument kimi ötürür və xəta çıxır.","common_mistake":"class Telebe:\n    def salam():\n        return \"Salam\"\nt = Telebe()\nprint(t.salam())","why_it_happens":"`t.salam()` çağırışı əslində `Telebe.salam(t)` deməkdir. Metod 0 parametr gözlədiyi halda 1 arqument (`t`) aldığı üçün `TypeError: Telebe.salam() takes 0 positional arguments but 1 was given` verir.","corrected_code":"class Telebe:\n    def salam(self):\n        return \"Salam\"\nt = Telebe()\nprint(t.salam())","expected_error":"TypeError"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('0d9fdb64-0426-40f9-8ecf-63e27a5f84c6', 'af185990-e820-4be7-8bcd-d027d6f01b3a', 'az', 'exercise', 14, 'Praktik Tapşırıq: Duzbucaqli sinfi (sahe və perimetr metodları)', '{"display_mode":"inline"}'::jsonb, '2e3fc4ba-09d0-47c4-8788-4de9f9a8c7c5', NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('473b8ea6-f136-45f1-849f-2324ae6930cd', 'af185990-e820-4be7-8bcd-d027d6f01b3a', 'az', 'explanation', 15, 'Həll və izah: Duzbucaqli sinfi (sahe və perimetr metodları)', '{"text":"Əvvəlcə tapşırığı özün həll etməyə çalış. Ancaq ilişəndə və ya yoxlamaq istəyəndə aşağıdakı həllə bax.","language":"python","reveal_title":"Həlli və izahı göstər","reveal_code":"class Duzbucaqli:\n    def __init__(self, en, uzunluq):\n        self.en = en\n        self.uzunluq = uzunluq\n\n    def sahe(self):\n        return self.en * self.uzunluq\n\n    def perimetr(self):\n        return 2 * (self.en + self.uzunluq)\n\na = int(input())\nb = int(input())\nd = Duzbucaqli(a, b)\nprint(d.sahe(), d.perimetr())","reveal_explanation":"`__init__` tərəfləri `self.en` və `self.uzunluq`-da saxlayır. `sahe` və `perimetr` metodları əlavə parametr istəmir, birbaşa `self` üzərindən hesablayır.","verify_stdin":"4\n5"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('da2f2b5f-c48e-4657-80a1-36f7d4379a5e', 'af185990-e820-4be7-8bcd-d027d6f01b3a', 'az', 'exercise', 16, 'Praktik Tapşırıq: Sayğac (Counter) sinfi', '{"display_mode":"inline"}'::jsonb, '7419012c-b9ee-4db0-8ed2-6611f499c639', NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('f7942c19-0b49-4a24-86cc-50d18a4e89c5', 'af185990-e820-4be7-8bcd-d027d6f01b3a', 'az', 'explanation', 17, 'Həll və izah: Sayğac (Counter) sinfi', '{"text":"Əvvəlcə tapşırığı özün həll etməyə çalış. Ancaq ilişəndə və ya yoxlamaq istəyəndə aşağıdakı həllə bax.","language":"python","reveal_title":"Həlli və izahı göstər","reveal_code":"class Saygac:\n    def __init__(self, baslangic=0):\n        self.deyer = baslangic\n\n    def artir(self):\n        self.deyer = self.deyer + 1\n\n    def sifirla(self):\n        self.deyer = 0\n\nn = int(input())\ns = Saygac()\nfor i in range(n):\n    s.artir()\nprint(s.deyer)","reveal_explanation":"`Saygac` öz daxili vəziyyətini (`self.deyer`) saxlayır və metodlar həmin vəziyyəti idarə edir.","verify_stdin":"5"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('02c1257b-d3b4-40f7-8242-cbf43c07d53b', 'af185990-e820-4be7-8bcd-d027d6f01b3a', 'az', 'explanation', 18, 'Çətinlik: Kitabxana Kitabı sinfi (icarəyə götür və qaytar)', '{"text":"`Kitab` sinfi yarat: `__init__(self, ad)` içində `self.ad = ad` və `self.mövcuddur = True` olsun. `gotur(self)` metodu kitab mövcuddursa `self.mövcuddur = False` edib `\"Verildi\"` qaytarsın, artıq götürülübsə `\"Artıq icarədədir\"` qaytarsın. `qaytar(self)` metodu `self.mövcuddur = True` edib `\"Qaytarıldı\"` qaytarsın. `\"Python\"` kitabı yarat, ardıcıl `gotur()`, `gotur()`, `qaytar()`, `gotur()` nəticələrini çap et.","language":"python","reveal_title":"Əvvəlcə özün cəhd et — Nümunə həlli və izahı göstər","reveal_code":"class Kitab:\n    def __init__(self, ad):\n        self.ad = ad\n        self.movcuddur = True\n\n    def gotur(self):\n        if self.movcuddur:\n            self.movcuddur = False\n            return \"Verildi\"\n        return \"Artıq icarədədir\"\n\n    def qaytar(self):\n        self.movcuddur = True\n        return \"Qaytarıldı\"\n\nk = Kitab(\"Python\")\nprint(k.gotur())\nprint(k.gotur())\nprint(k.qaytar())\nprint(k.gotur())","reveal_explanation":"Obyekt öz `self.movcuddur` vəziyyətini yadda saxladığı üçün ikinci `gotur()` çağırışı kitabın artıq icarədə olduğunu bilir."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('016e2d93-3cf5-4296-870e-934f5ef5b7f3', 'af185990-e820-4be7-8bcd-d027d6f01b3a', 'az', 'quiz', 19, 'Dərs 8.2 üzrə qısa test', '{"display_mode":"inline"}'::jsonb, NULL, 'd1b909b2-01d4-41a2-8799-c6aab270ed28', true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('dff8b51a-5fa0-4eb4-89c9-bd06b2aeb910', 'af185990-e820-4be7-8bcd-d027d6f01b3a', 'az', 'summary', 20, 'Dərsin Xülasəsi', '{"key_takeaways":["`class Ad:` yeni sinif (qəlib), `obj = Ad(...)` isə yeni obyekt yaradır.","`__init__(self, ...)` obyektin başlanğıc atributlarını (`self.x = x`) təyin edir.","Sinfin daxilində atributlara və digər metodlara həmişə `self.` vasitəsilə müraciət olunur."],"completion_criteria":["`__init__` və bir neçə metoddan ibarət sinif yaza bilirəm","Eyni sinifdən bir neçə müstəqil obyekt yaradıb işlədə bilirəm"],"next_step_hint":"Bəs kimsə bank hesabı obyektində `hesab.balans = -1000000` yazıb qaydaları poza bilərmi? Və ya `Tələbə` və `Müəllim` siniflərində ortaq olan `ad`, `yas` kodlarını təkrar yazmamaq üçün nə edirik? Növbəti dərsdə **Kapsulyasiya, İrsiyyət (Inheritance) və Polimorfizmi** öyrənəcəyik."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('3a8e0975-dfc7-4f6b-8b6b-075d2732f83a', 'f152ea55-eb86-41e8-810e-186b49715853', 'az', 'paragraph', 1, 'Niyə bu mövzunu öyrənirik?', '{"text":"Bank hesabının balansını kənardan birbaşa `hesab.balans = -5000` yazıb korlamaq təhlükəlidir — dəyişiklik yalnız yoxlama aparan `pul_yatir()` və `pul_cek()` metodları ilə olmalıdır (**Kapsulyasiya**). Bundan əlavə, `AdiHesab` və `emanetHesabi` 90% eyni qayda ilə işləyirsə, ortaq kodu baza sinifdə yazıb miras almaq (**İrsiyyət**) və fərqli siniflərdə eyni adlı metodu özünəməxsus icra etmək (**Polimorfizm**) OOP-nin 3 sütunudur.","objectives":["**Kapsulyasiya (`Encapsulation`):** `self._balans` konvensiyası və yoxlayıcı metodlarla məlumatı qorumaq","`__str__(self)` metodu ilə `print(obyekt)` çağırışında oxunaqlı mətn qaytarmaq","**İrsiyyət (`Inheritance`):** `class AltSinif(AnaSinif):` və `super().__init__(...)` ilə ana sinfin kodunu miras almaq","**Polimorfizm (`Polymorphism`):** müxtəlif alt-siniflərdə eyni adlı metodu yenidən təyin etmək (method overriding)"],"prerequisites":["Dərs 8.2: `class`, `__init__`, `self` və metodlar"]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('07497902-49b8-4dcc-8d31-c9fd6b2412d0', 'f152ea55-eb86-41e8-810e-186b49715853', 'az', 'heading', 2, NULL, '{"level":2,"text":"OOP-nin 3 sütunu: Kapsulyasiya, İrsiyyət və Polimorfizm"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('65d96e1e-b769-4f8a-88c1-b0a80900ba13', 'f152ea55-eb86-41e8-810e-186b49715853', 'az', 'paragraph', 3, NULL, '{"text":"1) **Kapsulyasiya (Qoruma):** Obyektin həssas atributunun qarşısına alt xətt qoyuruq (`self._balans = 0`) — bu, digər proqramçılara \"buna kənardan birbaşa toxunma, metodlardan istifadə et!\" deməkdir. `pul_cek(mebleg)` metodu isə yalnız `0 < mebleg <= self._balans` olduqda balansı azaldır.\n\n2) **İrsiyyət (Miras alma):** `class EmanetHesabi(BankHesabi):` yazdıqda yeni sinif `BankHesabi`-nın bütün metodlarını hazır miras alır! Ana sinfin `__init__`-ini çağırmaq üçün `super().__init__(sahib, balans)` yazırıq.\n\n3) **Polimorfizm (\"Çoxformalılıq\"):** `It` və `Pisik` siniflərinin hər ikisində `ses_cixar()` metodu var; eyni `for h in heyvanlar: print(h.ses_cixar())` dövrü it üçün `\"Hav!\"`, pişik üçün `\"Miyav!\"` çıxarır."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('06015a2c-acbf-44fb-828f-d26311a2278c', 'f152ea55-eb86-41e8-810e-186b49715853', 'az', 'example', 4, 'Analogiya: avtomat sürət qutusu (kapsulyasiya) və nəqliyyat ailəsi (irsiyyət)', '{"scenario":"Avtomobilin mühərrik dişliləri kapotun altında gizlədilib (kapsulyasiya) — sürücü dişliləri əllə fırlatmır, yalnız icazə verilən pedallardan (metodlardan) istifadə edir. `Avtomobil` və `Avtobus` isə `Neqliyyat` ana sinfindən təkər və mühərriki miras alır (irsiyyət).","language":"python","walkthrough":"__str__(self) xüsusi metodu: obyektin özünü `print(hesab)` ilə çap edəndə `<__main__.BankHesabi object at 0x...>` əvəzinə səliqəli mətn (`\"Aysel: 150 AZN\"`) çıxması üçün sinfin içində `def __str__(self): return ...` yazılır."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('704c896e-c497-499d-8e74-d9caa882fe50', 'f152ea55-eb86-41e8-810e-186b49715853', 'az', 'heading', 5, NULL, '{"level":2,"text":"Texniki izah: _atribut, super() və metodun üstündən yazma (overriding)"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('741b1047-e942-496b-88e0-d698ab8b4aea', 'f152ea55-eb86-41e8-810e-186b49715853', 'az', 'paragraph', 6, NULL, '{"text":"1) Python-da tək alt xətt (`self._balans`) \"qorunan daxili atribut\" konvensiyasıdır; iki alt xətt (`self.__balans`) isə adı dəyişdirərək (`name mangling`) kənar müraciəti çətinləşdirir.\n2) Alt-sinif öz `__init__` metodunda əvvəl `super().__init__(...)` çağıraraq ana sinfin atributlarını qurur, sonra öz əlavə atributunu (`self.faiz = faiz`) təyin edir.\n3) Alt-sinif ana sinifdəki metodla eyni adda metod yazdıqda ana metodu əvəz edir (**method overriding**)."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('4b0b5d0f-a5d1-498d-8652-8c8f87e731b5', 'f152ea55-eb86-41e8-810e-186b49715853', 'az', 'code', 7, 'İrsiyyət (super) və Polimorfizm sintaksisi', '{"language":"python","filename":"oop_inheritance.py","code":"class Isci:\n    def __init__(self, ad, maas):\n        self.ad = ad\n        self.maas = maas\n\n    def ayliq_gelir(self):\n        return self.maas\n\nclass Menecer(Isci):\n    def __init__(self, ad, maas, bonus):\n        super().__init__(ad, maas)\n        self.bonus = bonus\n\n    def ayliq_gelir(self):\n        return self.maas + self.bonus\n\nkomanda = [Isci(\"Murad\", 1000), Menecer(\"Aysel\", 1500, 300)]\nfor k in komanda:\n    print(k.ad, k.ayliq_gelir())","expected_output":"Murad 1000\nAysel 1800"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('a0e437e7-f907-49dc-8d6e-8ef550cb5423', 'f152ea55-eb86-41e8-810e-186b49715853', 'az', 'code', 8, 'Nümunə 1: Kapsulyasiya və __str__ ilə qorunan BankHesabi', '{"language":"python","filename":"bank_kapsulyasiya.py","code":"class BankHesabi:\n    def __init__(self, sahib, balans=0):\n        self.sahib = sahib\n        self._balans = balans\n\n    def pul_yatir(self, mebleg):\n        if mebleg > 0:\n            self._balans = self._balans + mebleg\n\n    def pul_cek(self, mebleg):\n        if 0 < mebleg <= self._balans:\n            self._balans = self._balans - mebleg\n            return True\n        return False\n\n    def balans_oxu(self):\n        return self._balans\n\n    def __str__(self):\n        return f\"{self.sahib}: {self._balans} AZN\"\n\nh = BankHesabi(\"Aysel\", 100)\nh.pul_yatir(50)\nprint(\"200 çəkmək:\", h.pul_cek(200))\nprint(\"40 çəkmək:\", h.pul_cek(40))\nprint(h)","expected_output":"200 çəkmək: False\n40 çəkmək: True\nAysel: 110 AZN"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('4c77131c-0686-493d-86e5-4d2420c3e450', 'f152ea55-eb86-41e8-810e-186b49715853', 'az', 'explanation', 9, 'Sətir-sətir izah və İcra addımları', '{"text":"`pul_cek(200)` balansdan çox olduğu üçün rədd edilir (`False`) və balans pozulmur; `print(h)` isə `__str__` metodunu işə salır.","steps":[{"line":23,"note":"`100 + 50 = 150` AZN."},{"line":24,"note":"`200 <= 150` yalandır → balans `150` qalır və `False` qaytarılır."},{"line":26,"note":"`print(h)` avtomatik `h.__str__()` çağırır: `\"Aysel: 110 AZN\"`."}]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('29ff25be-8406-4f4d-8dbe-caf03292066e', 'f152ea55-eb86-41e8-810e-186b49715853', 'az', 'code', 10, 'Nümunə 2: İrsiyyətlə EmanetHesabi (faiz əlavə edən alt-sinif)', '{"language":"python","filename":"emanet_irsiyyet.py","code":"class BankHesabi:\n    def __init__(self, sahib, balans=0):\n        self.sahib = sahib\n        self._balans = balans\n\n    def pul_yatir(self, mebleg):\n        if mebleg > 0:\n            self._balans = self._balans + mebleg\n\nclass EmanetHesabi(BankHesabi):\n    def __init__(self, sahib, balans, faiz):\n        super().__init__(sahib, balans)\n        self.faiz = faiz\n\n    def faiz_elave_et(self):\n        artim = self._balans * self.faiz / 100\n        self.pul_yatir(artim)\n\ne = EmanetHesabi(\"Murad\", 200, 10)\ne.faiz_elave_et()\nprint(e.sahib, e._balans)","expected_output":"Murad 220.0"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('5dbf532f-2ee6-49e2-8712-53c9b2941e49', 'f152ea55-eb86-41e8-810e-186b49715853', 'az', 'explanation', 11, 'Sətir-sətir izah və İcra addımları', '{"text":"`EmanetHesabi` `pul_yatir` metodunu yenidən yazmır — ana sinifdən miras alıb birbaşa işlədir!","steps":[{"line":12,"note":"`super().__init__(sahib, balans)` ana sinfin konstruktorunu işə salır."},{"line":17,"note":"Miras alınmış `self.pul_yatir(20.0)` balansı `220.0` edir."}]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('387c2424-55b8-4353-8130-042f60eb8420', 'f152ea55-eb86-41e8-810e-186b49715853', 'az', 'warning', 12, 'Xəta 1: __str__ metodunda mətn return etmək əvəzinə print etmək (TypeError)', '{"text":"`__str__` mütləq `str` (`return \"...\"`) qaytarmalıdır!","common_mistake":"class A:\n    def __str__(self):\n        print(\"Salam\")\na = A()\nprint(a)","why_it_happens":"`__str__` içində `return` olmadıqda o, `None` qaytarır və Python `TypeError: __str__ returned non-string (type NoneType)` verir.","corrected_code":"class A:\n    def __str__(self):\n        return \"Salam\"\na = A()\nprint(a)","expected_error":"TypeError"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('0b9e6ef9-ac7a-4823-8792-b5fbe66904c3', 'f152ea55-eb86-41e8-810e-186b49715853', 'az', 'warning', 13, 'Xəta 2: alt-sinfin __init__ metodunda super().__init__ çağırmağı unutmaq (AttributeError)', '{"text":"Ana sinfin `__init__`-i çağırılmasa ana atributlar (`self.ad`) yaradılmır.","common_mistake":"class Ana:\n    def __init__(self, ad):\n        self.ad = ad\nclass Alt(Ana):\n    def __init__(self, ad, bal):\n        self.bal = bal\nx = Alt(\"Aysel\", 90)\nprint(x.ad)","why_it_happens":"`Alt.__init__` ana sinfin `__init__`-ini əvəz etdi, amma `super().__init__(ad)` çağırmadığı üçün `self.ad` heç vaxt yaradılmadı.","corrected_code":"class Ana:\n    def __init__(self, ad):\n        self.ad = ad\nclass Alt(Ana):\n    def __init__(self, ad, bal):\n        super().__init__(ad)\n        self.bal = bal\nx = Alt(\"Aysel\", 90)\nprint(x.ad, x.bal)","expected_error":"AttributeError"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('88fb7e80-31ca-412f-8821-afff05b9f20d', 'f152ea55-eb86-41e8-810e-186b49715853', 'az', 'exercise', 14, 'Praktik Tapşırıq: Modul 8 Layihəsi: BankHesabi sinfi və əməliyyatlar', '{"display_mode":"inline"}'::jsonb, 'beae3948-5d19-401c-8c7d-77793c84f5e5', NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('2364647c-45df-42ea-89ab-43f59ba665cd', 'f152ea55-eb86-41e8-810e-186b49715853', 'az', 'explanation', 15, 'Həll və izah: Modul 8 Layihəsi: BankHesabi sinfi və əməliyyatlar', '{"text":"Əvvəlcə tapşırığı özün həll etməyə çalış. Ancaq ilişəndə və ya yoxlamaq istəyəndə aşağıdakı həllə bax.","language":"python","reveal_title":"Həlli və izahı göstər","reveal_code":"class BankHesabi:\n    def __init__(self, sahib, balans=0):\n        self.sahib = sahib\n        self._balans = balans\n\n    def yatir(self, m):\n        if m > 0:\n            self._balans = self._balans + m\n\n    def cek(self, m):\n        if 0 < m <= self._balans:\n            self._balans = self._balans - m\n            return True\n        return False\n\n    def balans(self):\n        return self._balans\n\nilk = input().split()\nhesab = BankHesabi(ilk[0], int(ilk[1]))\nn = int(input())\nfor i in range(n):\n    emr, m = input().split()\n    if emr == \"yatir\":\n        hesab.yatir(int(m))\n    elif emr == \"cek\":\n        hesab.cek(int(m))\nprint(f\"{hesab.sahib}: {hesab.balans()}\")","reveal_explanation":"Kapsulyasiya sayəsində `cek(200)` balansdan çox olduqda rədd edilir və `_balans` heç vaxt mənfiyə düşmür.","verify_stdin":"Aysel 100\n3\nyatir 50\ncek 200\ncek 30"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('2ef2302f-e0b3-4280-86b7-adc4134ee2f2', 'f152ea55-eb86-41e8-810e-186b49715853', 'az', 'exercise', 16, 'Praktik Tapşırıq: İrsiyyət və Polimorfizm: İşçi və Menecer maaşı', '{"display_mode":"inline"}'::jsonb, 'a986c888-48b2-4c40-8796-79f99ff80140', NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('85290edb-fcef-4703-8e86-a10a871f1c1f', 'f152ea55-eb86-41e8-810e-186b49715853', 'az', 'explanation', 17, 'Həll və izah: İrsiyyət və Polimorfizm: İşçi və Menecer maaşı', '{"text":"Əvvəlcə tapşırığı özün həll etməyə çalış. Ancaq ilişəndə və ya yoxlamaq istəyəndə aşağıdakı həllə bax.","language":"python","reveal_title":"Həlli və izahı göstər","reveal_code":"class Isci:\n    def __init__(self, ad, maas):\n        self.ad = ad\n        self.maas = maas\n\n    def gelir(self):\n        return self.maas\n\nclass Menecer(Isci):\n    def __init__(self, ad, maas, bonus):\n        super().__init__(ad, maas)\n        self.bonus = bonus\n\n    def gelir(self):\n        return self.maas + self.bonus\n\nh = input().split()\nm = Menecer(h[0], int(h[1]), int(h[2]))\nprint(m.gelir())","reveal_explanation":"`Menecer` `Isci`-dən miras alır, `super().__init__(ad, maas)` ilə ana atributları qurur və `gelir()` metodunu override edir.","verify_stdin":"Aysel 1500 400"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('c9f9d662-79ee-499c-8c0b-d8d5c068169c', 'f152ea55-eb86-41e8-810e-186b49715853', 'az', 'explanation', 18, 'Çətinlik: Komissiyalı Bank Hesabı (alt-sinif)', '{"text":"`BankHesabi` sinfindən miras alan `KomissiyaliHesab(BankHesabi)` yarat: hər pul çəkilişində məbləğin üzərinə `1` AZN komissiya əlavə olunsun (yəni `m + 1 <= self._balans` olduqda balansdan `m + 1` çıxılsın). Başlanğıc balansı `100` olan hesabdan `40` AZN çək və qalan balansı (`59`) çap et.","language":"python","reveal_title":"Əvvəlcə özün cəhd et — Nümunə həlli və izahı göstər","reveal_code":"class BankHesabi:\n    def __init__(self, sahib, balans=0):\n        self.sahib = sahib\n        self._balans = balans\n\n    def cek(self, m):\n        if 0 < m <= self._balans:\n            self._balans = self._balans - m\n            return True\n        return False\n\nclass KomissiyaliHesab(BankHesabi):\n    def cek(self, m):\n        return super().cek(m + 1)\n\nk = KomissiyaliHesab(\"Aysel\", 100)\nk.cek(40)\nprint(k._balans)","reveal_explanation":"`super().cek(m + 1)` ana sinfin `cek` metodunu `m + 1` ilə çağıraraq kod təkrarı olmadan komissiya qaydasını tətbiq edir!"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('3351cff6-e64a-4fd8-8120-de922551f736', 'f152ea55-eb86-41e8-810e-186b49715853', 'az', 'quiz', 19, 'Dərs 8.3 üzrə qısa test', '{"display_mode":"inline"}'::jsonb, NULL, '8ddf2e37-c3b1-4f27-8fb3-a575a8bd25e6', true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('d13774be-852d-4b25-8215-2acd2945e2c6', 'f152ea55-eb86-41e8-810e-186b49715853', 'az', 'summary', 20, 'Dərsin Xülasəsi', '{"key_takeaways":["Kapsulyasiya daxili vəziyyəti (`self._balans`) yoxlayıcı metodlar arxasında qoruyur.","İrsiyyət (`class Alt(Ana):` və `super().__init__()`) ortaq kodu təkrar yazmadan miras almağa imkan verir.","Polimorfizm fərqli sinif obyektlərinin eyni metod çağırışına özünəməxsus cavab verməsidir."],"completion_criteria":["Qorunan atributlu və `__str__` metodlu sinif qura bilirəm","`super().__init__()` ilə alt-sinif yaradıb metodu override edə bilirəm"],"next_step_hint":"Təbriklər, Modul 8 tamamlandı! İndi sonuncu — **Modul 9 (Praktik Mini-Layihələr və Yekun Buraxılış Layihəsi / Capstone)** modulunda bütün 8 modulda öyrəndiyimiz bilikləri birləşdirərək tam müstəqil tətbiqlər quracağıq!"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('894e42ab-5766-4a2a-8cb9-d31ec37c9ff1', 'f004b955-e99f-4ba7-8d0c-1d2e4ba808dd', 'az', 'paragraph', 1, 'Niyə bu mövzunu öyrənirik?', '{"text":"Peşəkar Python kodlarını oxuyanda 4 sətirlik `append` dövrünün əvəzinə `[x * x for x in a if x > 0]` kimi zərif birsətirli ifadələr, `range(len(a))` əvəzinə isə `enumerate()` və `zip()` görəcəksən. Bu alətlər kodu həm qısaldır, həm də Python-un öz üslubuna (**Pythonic**) uyğunlaşdırır.","objectives":["`[ifade for x in siyahi if sert]` (List Comprehension) ilə siyahı yaratmaq və filtrləmək","`{k: v for ...}` (Dict Comprehension) ilə bir sətirdə lüğət qurmaq","`for indeks, deyer in enumerate(siyahi, start=1):` ilə nömrələnmiş siyahı çap etmək","`for a, b in zip(siyahi1, siyahi2):` ilə iki siyahını paralel birləşdirmək"],"prerequisites":["Dərs 4.1: `for` dövrü","Dərs 5.1–5.4: siyahılar, kortej açılışı və lüğətlər"]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('b3a13784-a09c-425d-8d55-7a5b658a8b91', 'f004b955-e99f-4ba7-8d0c-1d2e4ba808dd', 'az', 'heading', 2, NULL, '{"level":2,"text":"Comprehension, enumerate() və zip() nədir?"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('9f519f7c-8899-4107-886b-300158504c16', 'f004b955-e99f-4ba7-8d0c-1d2e4ba808dd', 'az', 'paragraph', 3, NULL, '{"text":"1) **List Comprehension:** Boş siyahı yaradıb dövrdə `append` etməyin birsətirli qısa yoludur:\n`kvadratlar = [x * x for x in range(1, 5)]` → `[1, 4, 9, 16]`.\nSonuna `if` əlavə edib filtrləmək də olur: `[x for x in a if x > 0]`.\n\n2) **`enumerate(siyahi)`:** Dövr gedərkən həm elementin özünü, həm də onun sıra nömrəsini (indeksini) `(indeks, deyer)` cütlüyü kimi verir.\n\n3) **`zip(siyahi1, siyahi2)`:** Paltar zəncirbəndi (fermuar) kimi iki siyahının uyğun elementlərini cüt-cüt birləşdirir: `(\"Aysel\", 95)`, `(\"Murad\", 88)`."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('311175ac-6e81-4222-8b18-5573666d209e', 'f004b955-e99f-4ba7-8d0c-1d2e4ba808dd', 'az', 'example', 4, 'Analogiya: paltar zəncirbəndi (zip) və nömrəli bilet aparatı (enumerate)', '{"scenario":"Zəncirbənd (`zip`) sağ və sol tərəfdəki dişləri bir-bir qarşı-qarşıya bağlayır: 1-ci adla 1-ci balı, 2-ci adla 2-ci balı. `enumerate` isə növbə aparatı kimidir: gələn hər adama avtomatik sıra nömrəsi yapışdırır.","language":"python","walkthrough":"Oxunaqlılıq qaydası: List comprehension yalnız sadə çevirmə və filtr üçündür. İç-içə 3 dövr və ya mürəkkəb `if/elif/else` məntiqi varsa, adi `for` dövrü yazmaq daha təmizdir."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('b8375edc-80ab-4e66-8da6-b54734b6079e', 'f004b955-e99f-4ba7-8d0c-1d2e4ba808dd', 'az', 'heading', 5, NULL, '{"level":2,"text":"Texniki izah: comprehension → adi dövr çevrilməsi"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('ec575311-c6eb-4bf4-86a6-b4b72cb7bfd2', 'f004b955-e99f-4ba7-8d0c-1d2e4ba808dd', 'az', 'paragraph', 6, NULL, '{"text":"1) `[f(x) for x in S if P(x)]` ifadəsi tam olaraq bu dövrə bərabərdir:\n```python\nnetice = []\nfor x in S:\n    if P(x):\n        netice.append(f(x))\n```\n2) `dict(zip(adlar, ballar))` iki siyahıdan bir sətirdə lüğət qurmağın ən sürətli yoludur."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('30bf3b35-f3b6-402f-8e0b-b73d0573da4c', 'f004b955-e99f-4ba7-8d0c-1d2e4ba808dd', 'az', 'code', 7, 'Comprehension, enumerate və zip sintaksisi', '{"language":"python","filename":"pythonic_sintaksis.py","code":"cut_kvadrat = [x * x for x in range(1, 7) if x % 2 == 0]\nprint(cut_kvadrat)\nadlar = [\"Aysel\", \"Murad\"]\nballar = [95, 88]\nfor sira, (ad, bal) in enumerate(zip(adlar, ballar), start=1):\n    print(f\"{sira}. {ad} - {bal}\")","expected_output":"[4, 16, 36]\n1. Aysel - 95\n2. Murad - 88"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('3902c409-0e0b-4fb7-8de6-3c6e00d34783', 'f004b955-e99f-4ba7-8d0c-1d2e4ba808dd', 'az', 'code', 8, 'Nümunə 1: bir sətirdə input().split() ədədlərini oxumaq və filtrləmək', '{"language":"python","filename":"comp_input.py","code":"setir = \"10 -3 25 0 8\"\nededler = [int(h) for h in setir.split()]\nmusbetler = [x for x in ededler if x > 0]\nuzunluq_lugeti = {s: len(s) for s in [\"kod\", \"python\"]}\nprint(ededler)\nprint(musbetler)\nprint(uzunluq_lugeti)","expected_output":"[10, -3, 25, 0, 8]\n[10, 25, 8]\n{''kod'': 3, ''python'': 6}"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('3cba13f4-0079-4b9a-887c-1e1162e226b3', 'f004b955-e99f-4ba7-8d0c-1d2e4ba808dd', 'az', 'explanation', 9, 'Sətir-sətir izah və İcra addımları', '{"text":"3 sətirlik `for + append` dövrü `[int(h) for h in setir.split()]` ilə tək sətirdə yazılır.","steps":[{"line":2,"note":"Hər `h` mətnini `int(h)` edir və siyahıya yığır."},{"line":3,"note":"Yalnız `x > 0` şərtini ödəyənləri yeni siyahıya seçir."},{"line":4,"note":"Fiqurlu mötərizədə `s: len(s)` yazdığımız üçün `dict` (lüğət) yaranır."}]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('b4d8b94e-608c-4450-8e71-44fa22a068dc', 'f004b955-e99f-4ba7-8d0c-1d2e4ba808dd', 'az', 'code', 10, 'Nümunə 2: zip() ilə iki siyahıdan lüğət qurmaq', '{"language":"python","filename":"zip_dict.py","code":"mehsullar = [\"çay\", \"qəhvə\", \"tort\"]\nqiymetler = [2, 4, 6]\nmenyu = dict(zip(mehsullar, qiymetler))\nprint(menyu)","expected_output":"{''çay'': 2, ''qəhvə'': 4, ''tort'': 6}"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('d81fac7f-b308-4b20-8355-9d82f854f228', 'f004b955-e99f-4ba7-8d0c-1d2e4ba808dd', 'az', 'explanation', 11, 'Sətir-sətir izah və İcra addımları', '{"text":"`zip` uyğun elementləri cütləşdirir, `dict(...)` isə həmin cütlükləri açar-dəyər lüğətinə çevirir.","steps":[{"line":3,"note":"`zip` `(\"çay\", 2)`, `(\"qəhvə\", 4)`, `(\"tort\", 6)` cütlüklərini yaradır və `dict` onları lüğətə çevirir."}]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('322468ac-6d55-4992-8d37-6d5bacf515ba', 'f004b955-e99f-4ba7-8d0c-1d2e4ba808dd', 'az', 'warning', 12, 'Xəta: enumerate(a) nəticəsini tək dəyişənə açıb ədədlə toplamaq (TypeError)', '{"text":"`for x in enumerate(a):` yazdıqda `x` ədəd yox, `(indeks, deyer)` kortejidir!","common_mistake":"a = [10, 20]\nfor x in enumerate(a):\n    print(x + 1)","why_it_happens":"`enumerate` hər addımda `(0, 10)` korteji verir. Kortejin üzərinə `1` gəlmək `TypeError` yaradır. Həmişə `for i, deyer in enumerate(a):` kimi iki dəyişənə aç.","corrected_code":"a = [10, 20]\nfor i, deyer in enumerate(a):\n    print(i, deyer + 1)","expected_error":"TypeError"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('4749d812-bc21-4fd4-8bab-a14b01baa0aa', 'f004b955-e99f-4ba7-8d0c-1d2e4ba808dd', 'az', 'exercise', 13, 'Praktik Tapşırıq: Tək ədədlərin kvadratları (List Comprehension)', '{"display_mode":"inline"}'::jsonb, '73f5840e-024a-4ef4-8f4f-6d76ce5f1d5c', NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('09007091-ff93-4428-8d7f-d50c3af55f4b', 'f004b955-e99f-4ba7-8d0c-1d2e4ba808dd', 'az', 'explanation', 14, 'Həll və izah: Tək ədədlərin kvadratları (List Comprehension)', '{"text":"Əvvəlcə tapşırığı özün həll etməyə çalış. Ancaq ilişəndə və ya yoxlamaq istəyəndə aşağıdakı həllə bax.","language":"python","reveal_title":"Həlli və izahı göstər","reveal_code":"ededler = [int(h) for h in input().split()]\nnetice = [x * x for x in ededler if x % 2 != 0]\nprint(netice)","reveal_explanation":"`[x * x for x in ededler if x % 2 != 0]` yalnız tək ədədləri seçib onların kvadratından ibarət siyahı yaradır.","verify_stdin":"1 2 3 4 5"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('65fb4b83-161f-4797-89c3-77408711def9', 'f004b955-e99f-4ba7-8d0c-1d2e4ba808dd', 'az', 'exercise', 15, 'Praktik Tapşırıq: İki siyahını zip() ilə birləşdir', '{"display_mode":"inline"}'::jsonb, '6beecc1f-2df8-4ba8-81cd-4488a1a32d84', NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('41be8553-a252-4c8b-844d-6855c8213265', 'f004b955-e99f-4ba7-8d0c-1d2e4ba808dd', 'az', 'explanation', 16, 'Həll və izah: İki siyahını zip() ilə birləşdir', '{"text":"Əvvəlcə tapşırığı özün həll etməyə çalış. Ancaq ilişəndə və ya yoxlamaq istəyəndə aşağıdakı həllə bax.","language":"python","reveal_title":"Həlli və izahı göstər","reveal_code":"adlar = input().split()\nballar = input().split()\nfor sira, (ad, bal) in enumerate(zip(adlar, ballar), start=1):\n    print(f\"{sira}. {ad}: {bal}\")","reveal_explanation":"`zip(adlar, ballar)` ad və balı cütləşdirir, `enumerate(..., start=1)` isə 1-dən başlayan sıra nömrəsi verir.","verify_stdin":"Aysel Murad\n95 88"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('1fe34a82-929f-4c8b-8fe7-78eb1f42ebfb', 'f004b955-e99f-4ba7-8d0c-1d2e4ba808dd', 'az', 'explanation', 17, 'Çətinlik: Lüğətin açar və dəyərlərinin yerini dəyiş (Dict Comprehension)', '{"text":"Bir sətirdə `ad:kod` cütlükləri boşluqla ayrılaraq verilir (məsələn `Bakı:10 Gəncə:20 Şəki:55`). Dict comprehension ilə kodu açar, şəhəri dəyər olan tərs lüğət (`{\"10\": \"Bakı\", ...}`) qur və növbəti sətirdə verilən kod üzrə şəhəri çap et.","language":"python","reveal_title":"Əvvəlcə özün cəhd et — Nümunə həlli və izahı göstər","reveal_code":"cutler = [c.split(\":\") for c in input().split()]\nters = {kod: seher for seher, kod in cutler}\nsorğu = input().strip()\nprint(ters.get(sorğu, \"Tapılmadı\"))","verify_stdin":"Bakı:10 Gəncə:20 Şəki:55\n20","reveal_explanation":"`{kod: seher for seher, kod in cutler}` ifadəsi bir sətirdə açar və dəyərin yerini dəyişdirilmiş lüğət qurur."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('ecf2ebdd-7319-4bcd-8007-bb8cb6842468', 'f004b955-e99f-4ba7-8d0c-1d2e4ba808dd', 'az', 'quiz', 18, 'Dərs 9.1 üzrə qısa test', '{"display_mode":"inline"}'::jsonb, NULL, '480abb1a-485a-4fba-8fd5-5daad0d35f5f', true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('ed8d0d4e-0b5c-4e44-838c-004046701157', 'f004b955-e99f-4ba7-8d0c-1d2e4ba808dd', 'az', 'summary', 19, 'Dərsin Xülasəsi', '{"key_takeaways":["List/Dict Comprehension sadə çevirmə və filtr dövrlərini bir sətirdə aydın yazmağa imkan verir.","`enumerate()` indeks və dəyəri, `zip()` isə iki siyahının uyğun elementlərini cütləşdirir."],"completion_criteria":["`[... for x in ... if ...]` ilə siyahı filtrləyə bilirəm","`enumerate()` və `zip()` ilə kodumu `range(len(...))` ağırlığından azad edirəm"],"next_step_hint":"İndi Dərs 9.2-də lüğətlər, funksiyalar, JSON fayl yaddaşı və `try / except`-i birləşdirən **Praktik Layihə: Kontakt və Telefon Kitabçası Menecerini** quracağıq."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('f29ead15-eb85-4951-8620-d86224de4f82', '8f9724fb-4a5f-490e-8e91-e8e0200cda69', 'az', 'paragraph', 1, 'Niyə bu mövzunu öyrənirik?', '{"text":"Real dünyadakı əksər proqramlar **CRUD** (Create — yarat, Read — oxu/axtar, Update — yenilə, Delete — sil) əməliyyatları üzərində qurulur. Bu layihədə əmrlərlə idarə olunan və məlumatları JSON faylında saxlayan tam bir Kontakt Meneceri yazırsan.","objectives":["Lüğət üzərində CRUD (`elave`, `axtar`, `sil`, `siyahi`) funksiyalarını modulyar şəkildə qurmaq","Əmr dövrü (`while True:` + komanda emalı) ilə interaktiv konsol tətbiqi yazmaq","`json.dumps` / `json.loads` və `with open()` ilə kontaktları faylda saxlamaq və bərpa etmək"],"prerequisites":["Dərs 5.4: lüğətlər (`dict`, `.get()`, `.pop()`, `.items()`)","Dərs 6.1–6.4: funksional dekompozisiya","Dərs 7.1–7.4: `json`, `with open()` və `try / except`"]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('c06f8405-f8b0-4c33-899c-e7946e8df13c', '8f9724fb-4a5f-490e-8e91-e8e0200cda69', 'az', 'heading', 2, NULL, '{"level":2,"text":"Layihənin spesifikasiyası: Kontakt Meneceri"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('800d2bb4-8c0b-4603-804c-5e749f3e55e2', '8f9724fb-4a5f-490e-8e91-e8e0200cda69', 'az', 'paragraph', 3, NULL, '{"text":"**Məsələ:** İstifadəçi hər sətirdə bir əmr daxil edir (`cixis` yazılana qədər):\n- `elave <ad> <nomre>` → kontaktı lüğətə əlavə edir (və ya nömrəsini yeniləyir) və `Saxlanıldı: <ad>` çap edir.\n- `axtar <ad>` → ad lüğətdə varsa `<ad>: <nomre>`, yoxdursa `Tapılmadı: <ad>` çap edir.\n- `sil <ad>` → ad varsa lüğətdən silir (`kontaktlar.pop(ad)`) və `Silindi: <ad>`, yoxdursa `Tapılmadı: <ad>` çap edir.\n- `hamisi` → kontaktları adlarına görə əlifba sırası ilə (`sorted(kontaktlar.items())`) `<ad>: <nomre>` formatında çap edir (boşdursa `Kitabça boşdur`).\n- `cixis` → dövrü dayandırır."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('8cccdbfb-3ff1-41ae-8f6d-67f51e7fbe2d', '8f9724fb-4a5f-490e-8e91-e8e0200cda69', 'az', 'example', 4, 'Analogiya: telefonundakı "Contacts" tətbiqi', '{"scenario":"Telefonunda yeni nömrə yaddaşa yazırsan (`elave`), dostunun adını axtarırsan (`axtar`), köhnə nömrəni silirsən (`sil`) və bütün siyahıya əlifba sırası ilə baxırsan (`hamisi`).","language":"python","walkthrough":"Lüğətdən açarı silmək üçün `kontaktlar.pop(ad, None)` çox rahatdır: açar varsa silib dəyərini qaytarır, yoxdursa xəta vermədən `None` qaytarır."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('98079360-b940-4342-8093-deb4e40fb59b', '8f9724fb-4a5f-490e-8e91-e8e0200cda69', 'az', 'heading', 5, NULL, '{"level":2,"text":"Təklif olunan yanaşma və kod arxitekturası"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('c52477e1-9939-494b-888e-1fa91c901434', '8f9724fb-4a5f-490e-8e91-e8e0200cda69', 'az', 'paragraph', 6, NULL, '{"text":"1) `kontaktlar = {}` lüğəti bütün `ad -> nomre` cütlüklərini saxlayır.\n2) Hər sətir `h = input().split()` ilə bölünür; `emr = h[0]` əmrin növünü bildirir.\n3) Fayl yaddaşı üçün kontaktlar lüğətini `json.dumps(kontaktlar)` ilə `\"kontaktlar.json\"` faylına yazmaq və proqram açılanda `json.loads(f.read())` ilə geri yükləmək kifayətdir."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('0377342d-2062-4dd0-8ccc-f0308dbc281c', '8f9724fb-4a5f-490e-8e91-e8e0200cda69', 'az', 'code', 7, 'Lüğətdən təhlükəsiz silmə (.pop) və əlifba ilə çap', '{"language":"python","filename":"kontakt_numune.py","code":"k = {\"Murad\": \"050111\", \"Aysel\": \"055222\"}\nk.pop(\"Murad\", None)\nfor ad, tel in sorted(k.items()):\n    print(f\"{ad}: {tel}\")","expected_output":"Aysel: 055222"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('0b3e4108-4384-4841-838e-135bbbb8a8e1', '8f9724fb-4a5f-490e-8e91-e8e0200cda69', 'az', 'code', 8, 'Nümunə: Kontaktları JSON faylına yazmaq və geri yükləmək', '{"language":"python","filename":"kontakt_json.py","code":"import json\nkontaktlar = {\"Aysel\": \"050-100\", \"Murad\": \"055-200\"}\nwith open(\"_kodera_kontakt.json\", \"w\", encoding=\"utf-8\") as f:\n    f.write(json.dumps(kontaktlar))\n\nwith open(\"_kodera_kontakt.json\", \"r\", encoding=\"utf-8\") as f:\n    yuklenen = json.loads(f.read())\nprint(\"Yükləndi:\", len(yuklenen), \"kontakt ->\", yuklenen[\"Aysel\"])","expected_output":"Yükləndi: 2 kontakt -> 050-100"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('c21a4311-59c7-48e6-884d-69ace3a782d2', '8f9724fb-4a5f-490e-8e91-e8e0200cda69', 'az', 'explanation', 9, 'Sətir-sətir izah və İcra addımları', '{"text":"`json` və `with open` birləşdikdə bütöv lüğət tək sətirlə diskə yazılıb geri oxunur.","steps":[{"line":4,"note":"`json.dumps(kontaktlar)` lüğəti mətnə çevirib fayla yazır."},{"line":7,"note":"`json.loads(f.read())` fayldakı mətni yenidən Python lüğətinə çevirir."}]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('2debc157-5395-4dae-8549-ea7602c80a82', '8f9724fb-4a5f-490e-8e91-e8e0200cda69', 'az', 'warning', 10, 'Xəta: olmayan açarı del k[ad] və ya k.pop(ad) ilə yoxlamadan silmək (KeyError)', '{"text":"Silməzdən əvvəl açarın varlığını yoxlamadıqda `KeyError` yaranır.","common_mistake":"k = {\"Aysel\": \"123\"}\nk.pop(\"Orxan\")","why_it_happens":"`\"Orxan\"` lüğətdə yoxdur. Ya `if ad in k:` ilə yoxla, ya da 2-ci arqument kimi default ver: `k.pop(\"Orxan\", None)`.","corrected_code":"k = {\"Aysel\": \"123\"}\nsilinen = k.pop(\"Orxan\", None)\nprint(\"Silinən:\", silinen)","expected_error":"KeyError"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('bf8c5a8c-a61e-4267-89b4-997d64b55226', '8f9724fb-4a5f-490e-8e91-e8e0200cda69', 'az', 'exercise', 11, 'Praktik Tapşırıq: Layihə: İnteraktiv Kontakt Meneceri', '{"display_mode":"inline"}'::jsonb, '6b46878b-dbfc-44a5-8a1f-e723c43f911b', NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('47dd4f58-7f3e-479a-8c9b-868410b0c35f', '8f9724fb-4a5f-490e-8e91-e8e0200cda69', 'az', 'explanation', 12, 'Həll və izah: Layihə: İnteraktiv Kontakt Meneceri', '{"text":"Əvvəlcə tapşırığı özün həll etməyə çalış. Ancaq ilişəndə və ya yoxlamaq istəyəndə aşağıdakı həllə bax.","language":"python","reveal_title":"Həlli və izahı göstər","reveal_code":"kontaktlar = {}\nwhile True:\n    h = input().split()\n    emr = h[0]\n    if emr == \"cixis\":\n        break\n    elif emr == \"elave\":\n        ad, nomre = h[1], h[2]\n        kontaktlar[ad] = nomre\n        print(f\"Saxlanıldı: {ad}\")\n    elif emr == \"axtar\":\n        ad = h[1]\n        if ad in kontaktlar:\n            print(f\"{ad}: {kontaktlar[ad]}\")\n        else:\n            print(f\"Tapılmadı: {ad}\")\n    elif emr == \"sil\":\n        ad = h[1]\n        if ad in kontaktlar:\n            kontaktlar.pop(ad)\n            print(f\"Silindi: {ad}\")\n        else:\n            print(f\"Tapılmadı: {ad}\")\n    elif emr == \"hamisi\":\n        if len(kontaktlar) == 0:\n            print(\"Kitabça boşdur\")\n        else:\n            for ad, nomre in sorted(kontaktlar.items()):\n                print(f\"{ad}: {nomre}\")","reveal_explanation":"`while True:` dövrü hər əmri oxuyub `if / elif` budaqlarına yönləndirir. `sorted(kontaktlar.items())` kontaktları adlarına görə əlifba sırası ilə düzür.","verify_stdin":"elave Murad 050111\nelave Aysel 055222\naxtar Aysel\naxtar Orxan\nhamisi\nsil Murad\nhamisi\ncixis"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('a2291a68-8e78-4ab4-8bdb-e8cd9c9418ac', '8f9724fb-4a5f-490e-8e91-e8e0200cda69', 'az', 'explanation', 13, 'Çətinlik: Prefikslə (operator koduna görə) kontakt axtarışı', '{"text":"Kontakt menecerinə `operator <prefiks>` əmri əlavə et: nömrəsi verilən prefikslə (məsələn `050`) başlayan bütün kontaktların adlarını əlifba sırası ilə tək sətirdə boşluqla çap etsin (`nomre.startswith(prefiks)`).","language":"python","reveal_title":"Əvvəlcə özün cəhd et — Nümunə həlli və izahı göstər","reveal_code":"n = int(input())\nk = {}\nfor i in range(n):\n    ad, tel = input().split()\n    k[ad] = tel\npref = input().strip()\nuygun = sorted([ad for ad, tel in k.items() if tel.startswith(pref)])\nprint(\" \".join(uygun))","verify_stdin":"3\nMurad 050111\nAysel 055222\nEli 050999\n050","reveal_explanation":"List comprehension `[ad for ad, tel in k.items() if tel.startswith(pref)]` nömrəsi həmin prefikslə başlayan adları seçir və `sorted()` əlifba ilə düzür."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('dce38a79-7e5c-4487-81ab-3142333159ec', '8f9724fb-4a5f-490e-8e91-e8e0200cda69', 'az', 'quiz', 14, 'Dərs 9.2 Layihə testi', '{"display_mode":"inline"}'::jsonb, NULL, '398ab511-4106-49c9-8ef8-a1ec99be0735', true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('df5d6ea1-310a-4dc5-85bb-16cc6b47ba2b', '8f9724fb-4a5f-490e-8e91-e8e0200cda69', 'az', 'summary', 15, 'Dərsin Xülasəsi', '{"key_takeaways":["Lüğət (`dict`) açar üzrə sürətli axtarış, yeniləmə və silmə tələb edən CRUD tətbiqləri üçün ideal strukturdur.","Əmr dövrü (`while True:` + `input().split()`) interaktiv konsol proqramlarının əsas şablonudur."],"completion_criteria":["CRUD əməliyyatlı konsol tətbiqini sıfırdan yaza bilirəm","Lüğəti JSON faylında saxlayıb geri oxuya bilirəm"],"next_step_hint":"İndi kursun zirvəsinə — **Dərs 9.3: Yekun Buraxılış Layihəsinə (Capstone)** çatdıq! Burada OOP siniflərini, kolleksiyaları, funksiyaları, xəta idarəetməsini və hesabat generasiyasını birləşdirəcəksən."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('143cf6b7-dbaa-4853-8114-6b1f78df4049', '72d3749e-1548-47eb-8db8-320acb242789', 'az', 'paragraph', 1, 'Niyə bu mövzunu öyrənirik?', '{"text":"Bu dərs sənin sıfırdan başlayaraq müstəqil Python proqramçısına çevrildiyini sübut edən yekun sınaqdır. Burada tək bir mövzunu yox, kurs boyu öyrəndiyin **bütün anlayışları** (OOP sinifləri, siyahılar, lüğətlər, funksiyalar, mətn emalı, `try / except` və hesabat generasiyası) vahid bir sistemdə birləşdirəcəksən.","objectives":["`Telebe` və `Akademiya` OOP siniflərini sıfırdan layihələndirmək","Xətalı bal sətirlərini `try / except ValueError` ilə təhlükəsiz süzmək","Hər tələbənin orta balını, statusunu (`\"Əlaçı\"`, `\"Keçdi\"`, `\"Kəsildi\"`) və akademiya üzrə ümumi lideri hesablamaq","Tam strukturlaşdırılmış yekun hesabat çıxarmaq"],"prerequisites":["Modul 1–8 və Dərs 9.1–9.2: bütün Python təməl və OOP mövzuları"]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('ac4ea94c-94df-4d35-8fe2-958e6a71ec33', '72d3749e-1548-47eb-8db8-320acb242789', 'az', 'heading', 2, NULL, '{"level":2,"text":"Yekun Layihənin Məsələsi və Tələbləri"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('8b6f6881-cdcb-42c3-8808-4f62ac81f061', '72d3749e-1548-47eb-8db8-320acb242789', 'az', 'paragraph', 3, NULL, '{"text":"**Problem:** Kodera Akademiyası üçün tələbələrin imtahan nəticələrini qəbul edən, xətalı qeydləri süzən və yekun analitik hesabat hazırlayan OOP əsaslı sistem qurmalıyıq.\n\n**Tələblər:**\n1) **`Telebe` sinfi:**\n   - `__init__(self, ad)` → `self.ad = ad` və `self.ballar = []` siyahısı yaradır.\n   - `bal_elave_et(self, bal)` → yalnız `0 <= bal <= 100` olduqda `self.ballar` siyahısına əlavə edir.\n   - `orta_bal(self)` → ballar siyahısı boşdursa `0.0`, əks halda `round(sum(self.ballar) / len(self.ballar), 1)` qaytarır.\n   - `status(self)` → `orta_bal() >= 85` isə `\"Əlaçı\"`, `>= 51` isə `\"Keçdi\"`, əks halda `\"Kəsildi\"` qaytarır.\n\n2) **Giriş emalı və Xəta tutma:**\n   - Əvvəl N, sonra N sətirdə `<ad> <bal>` gəlir.\n   - Əgər `<bal>` tam ədədə çevrilə bilmirsə (`ValueError`) və ya `0..100` aralığında deyilsə, həmin qeyd ötürülür (amma tələbə artıq yaranıbsa saxlanılır; hələ yaranmayıbsa yalnız yararlı bal gələndə yaradılır).\n\n3) **Hesabat çıxışı:**\n   - Hər tələbə üçün ilk qeydiyyat sırası ilə: `<ad>: orta=<orta>, status=<status>`\n   - Ən sonda: `Lider: <ən_yüksək_orta_balı_olan_ad>`"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('d087205f-d95c-42b3-8a77-5d144a6f6a02', '72d3749e-1548-47eb-8db8-320acb242789', 'az', 'example', 4, 'Analogiya: real LMS-in (Kodera platformasının) arxa mühərriki', '{"scenario":"Hal-hazırda oxuduğun Kodera platforması da sənin hər dərsdəki və məşqdəki nəticələrini məhz bu cür obyektlərdə toplayır, orta göstəricini hesablayır və statusunu müəyyənləşdirir!","language":"python","walkthrough":"Layihəni birdən-birə bütöv yazmağa çalışma: əvvəl `Telebe` sinfini yaz və 1 tələbə üzərində yoxla; sonra lüğətdə (`telebeler = {}`, açar: ad, dəyər: `Telebe` obyekti) tələbələri toplayan dövrü qur."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('aa7d111f-4d75-4fa8-86bd-86821114c8fb', '72d3749e-1548-47eb-8db8-320acb242789', 'az', 'heading', 5, NULL, '{"level":2,"text":"Məsələnin addım-addım həll planı"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('9a070ad5-41d0-49ab-89b1-80ae554558a9', '72d3749e-1548-47eb-8db8-320acb242789', 'az', 'paragraph', 6, NULL, '{"text":"1) `class Telebe:` daxilində `__init__`, `bal_elave_et`, `orta_bal` və `status` metodlarını yaz.\n2) `telebeler = {}` lüğətində açar kimi tələbənin adını, dəyər kimi `Telebe(ad)` obyektini saxla.\n3) Hər sətri oxuyanda `try: bal = int(h[1]) except ValueError: continue` ilə xətalı mətni süz; sonra `if 0 <= bal <= 100:` şərti daxilində tələbə lüğətdə yoxdursa `telebeler[ad] = Telebe(ad)` yarat və `telebeler[ad].bal_elave_et(bal)` çağır.\n4) Sonda `telebeler.values()` üzərində dövr qurub həm hər tələbənin hesabat sətrini çap et, həm də `t.orta_bal() > lider_orta` ilə lideri tap."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('98b97866-3d20-4aaa-88d1-497ebda1d634', '72d3749e-1548-47eb-8db8-320acb242789', 'az', 'code', 7, 'Telebe sinfinin nümunə istifadəsi', '{"language":"python","filename":"capstone_numune.py","code":"class Telebe:\n    def __init__(self, ad):\n        self.ad = ad\n        self.ballar = []\n\n    def bal_elave_et(self, bal):\n        if 0 <= bal <= 100:\n            self.ballar.append(bal)\n\n    def orta_bal(self):\n        if len(self.ballar) == 0:\n            return 0.0\n        return round(sum(self.ballar) / len(self.ballar), 1)\n\nt = Telebe(\"Aysel\")\nt.bal_elave_et(90)\nt.bal_elave_et(100)\nprint(t.ad, t.orta_bal())","expected_output":"Aysel 95.0"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('3f735d30-5c5c-4dfe-848a-ba70e58c7a69', '72d3749e-1548-47eb-8db8-320acb242789', 'az', 'code', 8, 'Tam işlək nümunə: xətalı sətirlərin süzülməsi və yekun hesabat', '{"language":"python","filename":"capstone_full.py","code":"class Telebe:\n    def __init__(self, ad):\n        self.ad = ad\n        self.ballar = []\n\n    def bal_elave_et(self, bal):\n        if 0 <= bal <= 100:\n            self.ballar.append(bal)\n\n    def orta_bal(self):\n        if len(self.ballar) == 0:\n            return 0.0\n        return round(sum(self.ballar) / len(self.ballar), 1)\n\n    def status(self):\n        o = self.orta_bal()\n        if o >= 85:\n            return \"Əlaçı\"\n        if o >= 51:\n            return \"Keçdi\"\n        return \"Kəsildi\"\n\nqeydler = [\"Aysel 90\", \"Murad səhv\", \"Murad 60\", \"Aysel 150\", \"Aysel 80\"]\ntelebeler = {}\nfor s in qeydler:\n    ad, b_metn = s.split()\n    try:\n        bal = int(b_metn)\n    except ValueError:\n        continue\n    if 0 <= bal <= 100:\n        if ad not in telebeler:\n            telebeler[ad] = Telebe(ad)\n        telebeler[ad].bal_elave_et(bal)\n\nfor t in telebeler.values():\n    print(f\"{t.ad}: orta={t.orta_bal()}, status={t.status()}\")","expected_output":"Aysel: orta=85.0, status=Əlaçı\nMurad: orta=60.0, status=Keçdi"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('c2558c4a-304c-4d0f-853e-d3d88e200ac4', '72d3749e-1548-47eb-8db8-320acb242789', 'az', 'explanation', 9, 'Sətir-sətir izah və İcra addımları', '{"text":"`\"Murad səhv\"` `ValueError` ilə, `\"Aysel 150\"` isə `0..100` aralığı şərti ilə ötürülür; qalan yararlı ballar obyektlərdə toplanır.","steps":[{"line":27,"note":"`try / except ValueError` `\"səhv\"` mətnini tutur və `continue` ilə növbəti qeydə keçir."},{"line":31,"note":"`150` `0 <= bal <= 100` şərtini ödəmədiyi üçün rədd edilir."},{"line":36,"note":"Hər `Telebe` obyekti öz `orta_bal()` və `status()` metodlarını hesablayır."}]}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('e225fc26-4f87-4b23-8588-d27780c6b8f0', '72d3749e-1548-47eb-8db8-320acb242789', 'az', 'warning', 10, 'Xəta: sinif atributu kimi ballar = [] yazmaq (bütün tələbələrin ballarının qarışması!)', '{"text":"`self.ballar = []` əvəzinə `__init__`-dən çöldə `ballar = []` yazdıqda bütün obyektlər EYNİ siyahını paylaşır!","common_mistake":"class Telebe:\n    ballar = []\n    def __init__(self, ad):\n        self.ad = ad\nt1 = Telebe(\"Aysel\")\nt2 = Telebe(\"Murad\")\nt1.ballar.append(90)\nprint(\"Muradın balları:\", t2.ballar)","why_it_happens":"Sinif səviyyəsində yaradılan `ballar = []` bütün obyektlər üçün ortaq tək siyahı olur. Hər obyektin öz müstəqil siyahısı olması üçün mütləq `__init__` daxilində `self.ballar = []` yazılmalıdır.","corrected_code":"class Telebe:\n    def __init__(self, ad):\n        self.ad = ad\n        self.ballar = []\nt1 = Telebe(\"Aysel\")\nt2 = Telebe(\"Murad\")\nt1.ballar.append(90)\nprint(\"Muradın balları:\", t2.ballar)"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('2cbfe67b-7885-4cf9-8c34-bc2fc6f9f0bd', '72d3749e-1548-47eb-8db8-320acb242789', 'az', 'exercise', 11, 'Praktik Tapşırıq: Yekun Buraxılış Layihəsi (Capstone): Kodera Akademiya Analitika Sistemi', '{"display_mode":"inline"}'::jsonb, '85f107b3-0167-455d-83be-44ed57322eaa', NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('de96901b-7804-48c2-891c-2d8ce6a120a3', '72d3749e-1548-47eb-8db8-320acb242789', 'az', 'explanation', 12, 'Həll və izah: Yekun Buraxılış Layihəsi (Capstone): Kodera Akademiya Analitika Sistemi', '{"text":"Əvvəlcə tapşırığı özün həll etməyə çalış. Ancaq ilişəndə və ya yoxlamaq istəyəndə aşağıdakı həllə bax.","language":"python","reveal_title":"Həlli və izahı göstər","reveal_code":"class Telebe:\n    def __init__(self, ad):\n        self.ad = ad\n        self.ballar = []\n\n    def bal_elave_et(self, bal):\n        if 0 <= bal <= 100:\n            self.ballar.append(bal)\n\n    def orta_bal(self):\n        if len(self.ballar) == 0:\n            return 0.0\n        return round(sum(self.ballar) / len(self.ballar), 1)\n\n    def status(self):\n        o = self.orta_bal()\n        if o >= 85:\n            return \"Əlaçı\"\n        if o >= 51:\n            return \"Keçdi\"\n        return \"Kəsildi\"\n\nn = int(input())\ntelebeler = {}\nfor i in range(n):\n    h = input().split()\n    ad, b_metn = h[0], h[1]\n    try:\n        bal = int(b_metn)\n    except ValueError:\n        continue\n    if 0 <= bal <= 100:\n        if ad not in telebeler:\n            telebeler[ad] = Telebe(ad)\n        telebeler[ad].bal_elave_et(bal)\n\nlider_ad = \"\"\nlider_orta = -1.0\nfor t in telebeler.values():\n    o = t.orta_bal()\n    print(f\"{t.ad}: orta={o}, status={t.status()}\")\n    if o > lider_orta:\n        lider_orta = o\n        lider_ad = t.ad\nprint(f\"Lider: {lider_ad}\")","reveal_explanation":"Bu həll OOP (`Telebe` sinfi), lüğət (`telebeler`), siyahı (`self.ballar`), `try / except ValueError`, dövr və şərtləri birləşdirərək tam, dayanıqlı analitika sistemi qurur.","verify_stdin":"7\nAysel 90\nMurad 60\nAysel xeta\nLəman 40\nAysel 100\nMurad 150\nMurad 70"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('d3a0b434-8734-43c8-8935-ee31fe18e680', '72d3749e-1548-47eb-8db8-320acb242789', 'az', 'explanation', 13, 'Yekun Çağırış: Əlaçıların siyahısını JSON hesabatına çevir', '{"text":"Buraxılış layihəsini genişləndir: bütün tələbələri emal etdikdən sonra statusu `\"Əlaçı\"` olan tələbələrin adlarını siyahıya yığ və `json.dumps({\"elacilar\": siyahı, \"say\": len(siyahı)})` ilə JSON sətiri kimi çap et.","language":"python","reveal_title":"Əvvəlcə özün cəhd et — Nümunə həlli və izahı göstər","reveal_code":"import json\nn = int(input())\nballar = {}\nfor i in range(n):\n    ad, b = input().split()\n    if ad not in ballar:\n        ballar[ad] = []\n    ballar[ad].append(int(b))\nelacilar = [ad for ad, b in ballar.items() if sum(b) / len(b) >= 85]\nprint(json.dumps({\"elacilar\": elacilar, \"say\": len(elacilar)}))","verify_stdin":"3\nAysel 90\nMurad 70\nLəman 95","reveal_explanation":"List comprehension orta balı 85+-olan tələbələri seçir, `json.dumps` isə nəticəni standart JSON hesabatına çevirir."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('453ea03c-b7e4-40cd-8b5e-9be67d8a69bb', '72d3749e-1548-47eb-8db8-320acb242789', 'az', 'quiz', 14, 'Dərs 9.3 Yekun Kurs Testi', '{"display_mode":"inline"}'::jsonb, NULL, '5c6b4a88-6d51-4718-8ec4-38aebf5e502d', true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('5f0371c5-b66e-4110-8a5c-4a22c961aa7e', '72d3749e-1548-47eb-8db8-320acb242789', 'az', 'summary', 15, 'Dərsin Xülasəsi', '{"key_takeaways":["Sıfırdan başlayaraq dəyişənlər, şərtlər, dövrlər, kolleksiyalar, funksiyalar, fayllar, `try/except`, alqoritmlər və OOP siniflərini tam mənimsədin!","Böyük proqramları həmişə kiçik, aydın məsuliyyətli siniflərə və funksiyalara bölərək qur."],"completion_criteria":["Yekun Buraxılış Layihəsini müstəqil şəkildə yazıb bütün avtomatik testlərdən keçirə bilirəm","Öz ideyalarımı Python-da sıfırdan layihələndirib işlək proqrama çevirə bilirəm"],"next_step_hint":"Təbriklər — Kodera Akademiyasının \"Python Proqramlaşdırma — Sıfırdan Başlanğıc\" kursunu tam bitirdin! İndi bu təməl üzərində Veb Backend (FastAPI/Django), Verilənlər Analitikası (SQL, Pandas) və ya Avtomatlaşdırma layihələrinə keçə bilərsən."}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.lesson_content_blocks (id, lesson_id, locale, block_type, sort_order, title, content, exercise_id, quiz_id, is_published)
VALUES ('63000000-0000-4000-8000-000000000003', '30000000-0000-4000-8000-000000000010', 'az', 'code', 1, 'İlk SELECT sorğusu', '{"language":"sql","filename":"query.sql","code":"SELECT full_name, email\nFROM profiles\nWHERE account_status = ''active'';"}'::jsonb, NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;

COMMIT;
