import type { ContentPlan } from './content-types';

// Bu dosya frontend-builder tarafından güncellendi (polish sonrası).
// Son güncelleme: 2026-04-18T16:23:34.147Z
export const content: ContentPlan = {
  "meta": {
    "companyName": "Flowbase",
    "tagline": "Onboarding'i tahminden çıkarın. Veriyle yönetin.",
    "description": "B2B SaaS ekipleri için müşteri onboarding ve aktivasyon platformu. Yeni kullanıcılarınız ilk haftada başarıya ulaşsın.",
    "language": "tr",
    "navigation": [
      {
        "label": "Ana Sayfa",
        "href": "/"
      },
      {
        "label": "Hakkımızda",
        "href": "/about"
      },
      {
        "label": "Çözümler",
        "href": "/services"
      },
      {
        "label": "Blog",
        "href": "/blog"
      },
      {
        "label": "İletişim",
        "href": "/contact"
      }
    ],
    "footer": {
      "about": "Flowbase, B2B SaaS ekiplerinin yeni müşterilerini ilk haftada başarıya taşımasını sağlayan onboarding platformudur. Veriyle yönetin, tahminle değil.",
      "columns": [
        {
          "title": "Şirket",
          "links": [
            {
              "label": "Hakkımızda",
              "href": "/about"
            },
            {
              "label": "Blog",
              "href": "/blog"
            },
            {
              "label": "İletişim",
              "href": "/contact"
            }
          ]
        },
        {
          "title": "Çözümler",
          "links": [
            {
              "label": "Onboarding Akışları",
              "href": "/services"
            },
            {
              "label": "Aktivasyon Analitiği",
              "href": "/services"
            },
            {
              "label": "Entegrasyonlar",
              "href": "/services"
            }
          ]
        },
        {
          "title": "Yasal",
          "links": [
            {
              "label": "KVKK",
              "href": "/kvkk"
            },
            {
              "label": "Gizlilik Politikası",
              "href": "/gizlilik"
            },
            {
              "label": "Çerez Politikası",
              "href": "/cerez"
            }
          ]
        }
      ],
      "copyright": "© 2026 Flowbase. Tüm hakları saklıdır.",
      "social": [
        {
          "platform": "linkedin",
          "url": "https://linkedin.com/company/flowbase"
        },
        {
          "platform": "twitter",
          "url": "https://twitter.com/flowbase"
        }
      ]
    }
  },
  "pages": [
    {
      "slug": "home",
      "title": "Ana Sayfa",
      "metaTitle": "Flowbase | Müşteri Onboarding ve Aktivasyon Platformu",
      "metaDescription": "B2B SaaS ekipleri için onboarding platformu. Yeni müşterileriniz ilk haftada ürünü anlasın ve kullanmaya başlasın.",
      "sections": [
        {
          "type": "hero",
          "headline": "İlk haftada değer gören müşteriler, kalan müşterilerdir.",
          "subheadline": "Onboarding akışlarınızı davranış verisiyle şekillendirin; aktivasyon oranınız tahminle değil, kanıtla yükselsin.",
          "primaryCta": {
            "label": "14 Gün Ücretsiz Başlayın",
            "href": "/contact"
          },
          "secondaryCta": {
            "label": "Demo İsteyin",
            "href": "/contact"
          }
        },
        {
          "type": "feature-grid",
          "headline": "Neden Flowbase?",
          "items": [
            {
              "icon": "Compass",
              "title": "Rehberli Onboarding Akışları",
              "description": "Müşterilerinizi ürünün doğru adımlarına yönlendirin; tahmin değil, yapı ile."
            },
            {
              "icon": "BarChart",
              "title": "Aktivasyon Analitiği",
              "description": "Hangi adımda kullanıcı kaybettiğinizi görün, time-to-value'yu kısaltın."
            },
            {
              "icon": "Zap",
              "title": "Hızlı Entegrasyon",
              "description": "Stripe, HubSpot ve Segment ile dakikalar içinde bağlanın — kod yazmadan."
            },
            {
              "icon": "Users",
              "title": "CS ve PM Uyumu",
              "description": "Customer success ve product ekipleri aynı onboarding verisini paylaşır."
            }
          ]
        },
        {
          "type": "about",
          "headline": "Onboarding'i bir süreç olarak kurun.",
          "body": [
            "Çoğu SaaS ekibi onboarding'i sezgiyle yönetir — hangi adımın işe yaradığını bilmeden. Flowbase, bu süreci ölçülebilir hale getirir.",
            "Product manager'lar ve customer success liderleri, Flowbase ile hangi müşterinin nerede takıldığını görür ve akışı veriye dayalı olarak iyileştirir."
          ]
        },
        {
          "type": "stats",
          "headline": "Rakamlarla",
          "items": [
            {
              "label": "Aktif kullanıcı",
              "value": "12.500+",
              "_isPlaceholder": true
            },
            {
              "label": "Ülke",
              "value": "34",
              "_isPlaceholder": true
            },
            {
              "label": "Uptime (son 12 ay)",
              "value": "%99.98",
              "_isPlaceholder": true
            },
            {
              "label": "Günlük API çağrısı",
              "value": "4M+",
              "_isPlaceholder": true
            }
          ]
        },
        {
          "type": "services",
          "headline": "Ne Yapıyoruz",
          "items": [
            {
              "title": "Onboarding Akışı Tasarımı",
              "description": "Müşteri segmentine göre özelleştirilmiş adım adım akışlar oluşturun. İlk oturum açmadan ilk değer anına kadar her adımı planlayın."
            },
            {
              "title": "Aktivasyon Takibi",
              "description": "Kullanıcıların ürünü ne zaman anladığını ölçün. Aktivasyon milestone'larını tanımlayın, gerçek zamanlı izleyin."
            },
            {
              "title": "Entegrasyon Katmanı",
              "description": "PostgreSQL, Stripe, HubSpot ve Segment verilerini tek noktada birleştirin. Onboarding kararlarını gerçek müşteri verisiyle alın."
            },
            {
              "title": "CS Ekibi Araçları",
              "description": "Müşteri sağlığını erken görün, risk altındaki hesaplara proaktif müdahale edin."
            }
          ]
        },
        {
          "type": "testimonials",
          "headline": "Müşterilerimiz ne diyor",
          "items": [
            {
              "quote": "Entegrasyonu bir öğleden sonrada bitirdik; ertesi sabah ekip bize dönüp \"niye önceden kullanmıyorduk\" diye sordu.",
              "author": "Ceren B.",
              "role": "Büyüme lideri, orta ölçekli SaaS",
              "_isPlaceholder": true
            },
            {
              "quote": "Destek ekibi sadece soruyu cevaplamıyor, kullanımımızı iyileştirecek önerilerle geri dönüyor. Fark burada başlıyor.",
              "author": "Ege Ö.",
              "role": "Ürün yöneticisi",
              "_isPlaceholder": true
            },
            {
              "quote": "Veri tarafı şeffaf ve dışa aktarılabilir. Yıllardır lock-in endişesiyle baktığımız kategoride ilk rahat hissettiğimiz araç.",
              "author": "Serkan T.",
              "role": "CTO, fintech scale-up",
              "_isPlaceholder": true
            }
          ]
        },
        {
          "type": "cta",
          "headline": "İlk müşteriniz ilk haftada başarıya ulaşsın.",
          "subheadline": "14 gün boyunca Flowbase'i ekibinizle deneyin — aktivasyon oranlarınızın nasıl değiştiğini görün.",
          "primaryCta": {
            "label": "14 Gün Ücretsiz Dene",
            "href": "/contact"
          }
        }
      ]
    },
    {
      "slug": "about",
      "title": "Hakkımızda",
      "metaTitle": "Hakkımızda | Flowbase",
      "metaDescription": "Flowbase, B2B SaaS ekiplerinin müşteri aktivasyonunu veriyle yönetmesini sağlayan onboarding platformudur.",
      "sections": [
        {
          "type": "hero",
          "headline": "Onboarding'i tahmin değil, veriyle yönetin.",
          "subheadline": "Flowbase, SaaS ekiplerinin müşteri aktivasyonunu ölçülebilir kılmak için kuruldu.",
          "primaryCta": {
            "label": "Demo Talep Edin",
            "href": "/contact"
          }
        },
        {
          "type": "about",
          "headline": "Neden Var Olduk",
          "body": [
            "B2B SaaS şirketleri müşteri kazanmak için büyük kaynak harcar — ancak o müşterinin ürünü gerçekten kullanmaya başlaması çoğunlukla şansa bırakılır. Flowbase bu boşluğu kapatmak için tasarlandı.",
            "Ekibimiz, product ve customer success alanlarında çalışmış kişilerden oluşuyor. Onboarding'in neden başarısız olduğunu içeriden biliyoruz ve çözümü de içeriden inşa ettik."
          ]
        },
        {
          "type": "feature-grid",
          "headline": "Nasıl Çalışıyoruz",
          "items": [
            {
              "icon": "Target",
              "title": "Önce Hedef, Sonra Akış",
              "description": "Her onboarding akışı, müşterinin ulaşması gereken ilk değer anından geriye doğru tasarlanır."
            },
            {
              "icon": "Layers",
              "title": "Veri Katmanlı Kararlar",
              "description": "Segment ve PostgreSQL verilerini kullanarak onboarding adımlarını gerçek kullanım örüntülerine göre iyileştirin."
            },
            {
              "icon": "MessageSquare",
              "title": "Ekip Uyumu Önce Gelir",
              "description": "CS ve PM ekipleri aynı tabloya bakar; onboarding artık tek ekibin sorunu değil."
            }
          ]
        },
        {
          "type": "cta",
          "headline": "Ekibinizle tanışalım mı?",
          "subheadline": "Demo talep edin, Flowbase'in ekibinize nasıl uyduğunu birlikte görelim.",
          "primaryCta": {
            "label": "Demo Talep Edin",
            "href": "/contact"
          }
        }
      ]
    },
    {
      "slug": "services",
      "title": "Çözümler",
      "metaTitle": "Çözümler | Flowbase",
      "metaDescription": "Flowbase onboarding akışları, aktivasyon analitiği ve entegrasyon katmanıyla SaaS ekiplerine tam bir aktivasyon altyapısı sunar.",
      "sections": [
        {
          "type": "hero",
          "headline": "Aktivasyonu sisteme dönüştürün.",
          "subheadline": "Onboarding'den analitiğe, entegrasyondan CS araçlarına — tek platform.",
          "primaryCta": {
            "label": "14 Gün Ücretsiz Deneyin",
            "href": "/contact"
          }
        },
        {
          "type": "services",
          "headline": "Çözümlerimiz",
          "items": [
            {
              "title": "Onboarding Akışı Tasarımı",
              "description": "Müşteri segmentine veya ürün planına göre dallanabilen akışlar oluşturun. Kodsuz editörle CS ekibi bağımsız çalışır, her adımda doğru mesajı doğru zamanda gösterin."
            },
            {
              "title": "Aktivasyon Analitiği",
              "description": "Aktivasyon milestone'larını siz tanımlarsınız — Flowbase hangi kullanıcının nerede durduğunu gerçek zamanlı gösterir. Time-to-value'yu kısaltmak için hangi adımın optimize edilmesi gerektiğini veriden okuyun."
            },
            {
              "title": "Entegrasyon Katmanı",
              "description": "Stripe, HubSpot, Segment ve PostgreSQL verilerini tek onboarding bağlamında birleştirin. Kurulum dakikalar içinde tamamlanır, süregelen bakım gerektirmez."
            },
            {
              "title": "CS Ekibi Panosu",
              "description": "Müşteri sağlık skorlarını, tamamlanan onboarding adımlarını ve risk sinyallerini tek ekranda görün. Proaktif müdahale için erken uyarı sistemi olarak kullanın."
            }
          ]
        },
        {
          "type": "cta",
          "headline": "Hangi çözüm size uygun?",
          "subheadline": "14 günlük ücretsiz denemeyle tüm özellikleri ekibinizde test edin.",
          "primaryCta": {
            "label": "Ücretsiz Başlayın",
            "href": "/contact"
          }
        },
        {
          "type": "faq",
          "headline": "Sık Sorulan Sorular",
          "items": [
            {
              "question": "Ücretsiz deneme var mı?",
              "answer": "14 gün boyunca kredi kartı bilgisi istemeden deneyebilirsiniz. Süre sonunda ücretli bir plana geçmezseniz hesap sadece okunur moda düşer.",
              "_isPlaceholder": true
            },
            {
              "question": "Fiyatlandırma nasıl işliyor?",
              "answer": "Aktif kullanıcı başına aylık ücret. Yıllık ödemede %20 indirim; kurumsal planlarda özel fiyatlandırma mevcut.",
              "_isPlaceholder": true
            },
            {
              "question": "Hangi entegrasyonlarınız var?",
              "answer": "Slack, Notion, Linear, GitHub, Google Workspace ve Zapier doğrudan destekleniyor. REST API ve webhook altyapısı ile ek entegrasyonlar mümkün.",
              "_isPlaceholder": true
            },
            {
              "question": "Verilerim nerede tutuluyor?",
              "answer": "AB (Frankfurt) bölgesinde; istek halinde ABD bölgesine taşıma yapılabilir. Tüm veriler at-rest şifreli, yedekler 30 gün geçmişe kadar erişilebilir.",
              "_isPlaceholder": true
            },
            {
              "question": "Güvenlik sertifikalarınız neler?",
              "answer": "SOC 2 Type II, GDPR ve KVKK uyumlu; yıllık penetrasyon testi raporları istek üzerine paylaşılıyor.",
              "_isPlaceholder": true
            },
            {
              "question": "Vazgeçmek istersem verilerimi alabilir miyim?",
              "answer": "Evet. Hesap iptalinde verileriniz 30 gün boyunca CSV ve JSON formatında indirilebilir kalır; sonrasında güvenli şekilde silinir.",
              "_isPlaceholder": true
            }
          ]
        }
      ]
    },
    {
      "slug": "contact",
      "title": "İletişim",
      "metaTitle": "İletişim | Flowbase",
      "metaDescription": "Flowbase hakkında sorularınız için bize ulaşın veya 14 günlük ücretsiz deneme için demo talep edin.",
      "sections": [
        {
          "type": "hero",
          "headline": "Konuşalım.",
          "subheadline": "Demo talebi, entegrasyon sorusu veya fiyatlandırma için ekibimize yazın.",
          "primaryCta": {
            "label": "hello@flowbase.io",
            "href": "mailto:hello@flowbase.io"
          }
        },
        {
          "type": "contact",
          "headline": "Bize Ulaşın",
          "email": "hello@flowbase.io",
          "address": "İstanbul, Türkiye",
          "formEnabled": true
        }
      ]
    },
    {
      "slug": "blog",
      "title": "Blog",
      "metaTitle": "Blog | Flowbase",
      "metaDescription": "Müşteri onboarding, aktivasyon stratejileri ve SaaS büyümesi üzerine product ve CS ekipleri için içerikler.",
      "sections": [
        {
          "type": "hero",
          "headline": "Onboarding üzerine net fikirler.",
          "subheadline": "Product manager'lar ve CS liderleri için aktivasyon stratejileri, vaka analizleri ve pratik rehberler.",
          "primaryCta": {
            "label": "Ücretsiz Başlayın",
            "href": "/contact"
          }
        },
        {
          "type": "blog",
          "headline": "Blog",
          "description": "Ürün ve mühendislik ekibimizden paylaşımlar.",
          "items": [
            {
              "title": "Kurumsal kullanıcılar için yeni denetim günlüğü",
              "summary": "Büyük organizasyonlardan gelen geri bildirimle, tüm kritik aksiyonları filtrelenebilir bir zaman çizelgesinde görüntüleyebileceğiniz yeni panel yayında.",
              "date": "2026-03-18",
              "category": "Ürün",
              "_isPlaceholder": true
            },
            {
              "title": "10 kat büyüyen ekipler için dokümantasyon stratejisi",
              "summary": "Hızlı büyüyen ekiplerde bilgi nasıl hızla kaybolur ve bu kaybı engellemek için üç basit kural.",
              "date": "2026-02-25",
              "category": "Pratik",
              "_isPlaceholder": true
            },
            {
              "title": "Postgres'i tercih etme nedenlerimiz",
              "summary": "Öncelik sırası değişmeyen bir veri katmanı için neden hâlâ Postgres seçiyoruz; ve ölçeklendirirken dikkat ettiğimiz üç şey.",
              "date": "2026-01-30",
              "category": "Mühendislik",
              "_isPlaceholder": true
            }
          ]
        },
        {
          "type": "cta",
          "headline": "Siz de deneyin.",
          "subheadline": "14 günlük ücretsiz denemeyle Flowbase'i ekibinizde görün.",
          "primaryCta": {
            "label": "Ücretsiz Başlayın",
            "href": "/contact"
          }
        }
      ]
    }
  ]
};
