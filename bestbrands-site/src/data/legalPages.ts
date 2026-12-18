export type LegalInlinePart =
  | string
  | { strong: string }
  | { em: string }
  | { link: { text: string; href: string; external?: boolean } };

export type LegalBlock =
  | { type: 'p'; content: LegalInlinePart[] }
  | { type: 'h2'; text: string }
  | { type: 'ul'; items: string[] }
  | {
      type: 'table';
      headers?: string[];
      rows: LegalInlinePart[][][];
    }
  | {
      type: 'kvList';
      rows: { label: string; value: string }[];
    }
  | { type: 'updated'; text: string };

export interface LegalPageEntry {
  slug: 'gizlilik-ve-guvenlik-politikasi' | 'cerez-politikasi' | 'kvkk-aydinlatma-metni';
  eyebrow: string;
  heroTitle: string;
  documentTitle?: string;
  heroImage: string;
  heroDesktopPos: string;
  heroMobilePos: string;
  blocks: LegalBlock[];
}

export const LEGAL_NAV_LINKS: { slug: string; label: string; href: string }[] = [
  {
    slug: 'gizlilik-ve-guvenlik-politikasi',
    label: 'Gizlilik ve Güvenlik',
    href: '/gizlilik-ve-guvenlik-politikasi/',
  },
  {
    slug: 'cerez-politikasi',
    label: 'Çerez Politikası',
    href: '/cerez-politikasi/',
  },
  {
    slug: 'kvkk-aydinlatma-metni',
    label: 'KVKK Aydınlatma Metni',
    href: '/kvkk-aydinlatma-metni/',
  },
  {
    slug: 'bilgi-toplumu-hizmetleri',
    label: 'Bilgi Toplumu Hizmetleri',
    href: '/bilgi-toplumu-hizmetleri/',
  },
];

export const LEGAL_PAGES: Record<LegalPageEntry['slug'], LegalPageEntry> = {
  'gizlilik-ve-guvenlik-politikasi': {
    slug: 'gizlilik-ve-guvenlik-politikasi',
    eyebrow: 'Kurumsal Politikalar',
    heroTitle: 'Gizlilik ve Güvenlik Politikası',
    heroImage: '/assets/heroes/denetim-ve-hukuki-belgeler.webp',
    heroDesktopPos: '60% center',
    heroMobilePos: '83% 50%',
    blocks: [
      {
        type: 'p',
        content: [
          { strong: '[Best Brands Grup Enerji Yatırım A.Ş.]' },
          ' (“',
          { strong: 'Şirket' },
          '“), internet sitesini ziyaret edenlerin gizliliğini korumayı ilke edinmiştir. İşbu Gizlilik ve Güvenlik Politikası; internet sitemizi (“',
          { strong: 'Site' },
          '“) kullanırken ziyaretçilere ilişkin hangi bilgilerin toplandığını, bu bilgilerin nasıl kullanıldığını ve korunduğunu açıklamaktadır. Ayrıca bu bilgilerin doğruluğunu nasıl denetleyebileceğiniz ve dilediğinizde Şirketimize başvurarak silinmesini nasıl sağlayabileceğiniz de bu metinde belirtilmektedir. Söz konusu bilgilerin, yürürlükteki veri koruma düzenlemelerine uygun olarak işlenmesi ve kullanılması için gerekli her türlü işlem Şirketimiz tarafından yerine getirilecektir.',
        ],
      },
      { type: 'h2', text: 'Toplanan Bilgiler ve Kullanımı' },
      {
        type: 'p',
        content: [
          'Şirketimiz, size daha iyi hizmet sunabilmek amacıyla ad-soyad, e-posta, telefon gibi bazı kişisel bilgilerinizi talep edebilmektedir. Belirli bir kişiye ait bilgilerin kullanılması ve işlenmesi, yalnızca bu kişinin kendi isteğiyle veri girmesi ya da bu hususta açık rıza vermesi halinde mümkündür. Veri girilmesi veya açık rıza verilmesi, kişinin bu metinde belirtilen hususlarda mutabık olduğunu gösterir.',
        ],
      },
      {
        type: 'p',
        content: [
          'Sitemizi ziyaret ettiğinizde; sistem yönetimi, istatistik ve yedekleme uygulamalarının gerektirdiği bazı bilgiler sunucularımızda otomatik olarak kaydedilebilir. Bu veriler arasında internet servis sağlayıcınızın adı, bazı durumlarda IP adresiniz, tarayıcı yazılımınızın sürümü, erişim sağladığınız cihazın işletim sistemi, sizi yönlendiren internet sitesi ve sitemizde ziyaret ettiğiniz sayfalar yer alabilir. Bu bilgiler yalnızca Şirketimiz bünyesinde, hizmet kalitesinin artırılması ve site performansının iyileştirilmesi amacıyla, anonim hale getirilerek kullanılmaktadır.',
        ],
      },
      {
        type: 'p',
        content: [
          'Şirketimiz söz konusu bilgileri, ilgili kişinin bilgisi veya aksi yöndeki talimatı olmaksızın üçüncü şahıslarla paylaşmamakta, faaliyet dışı hiçbir ticari amaçla kullanmamakta ve satmamaktadır. Bu verilerin dışarıdan bir hizmet sağlayıcıya aktarılması gerektiğinde, veri güvenliğine ilişkin yasal düzenlemeler çerçevesinde gerekli teknik ve idari tedbirler alınmaktadır.',
        ],
      },
      { type: 'h2', text: 'Bilgilerin Üçüncü Kişilerle Paylaşımı' },
      {
        type: 'p',
        content: [
          'Şirketimiz, kişisel bilgilerinizi yalnızca aşağıda belirtilen yasal durumlarda ve yasal prosedürler çerçevesinde üçüncü kişilere açıklayabilir:',
        ],
      },
      {
        type: 'ul',
        items: [
          'Yasal mercilerden bu yönde yazılı bir talep gelmesi halinde,',
          'Şirketimizin mülkiyet ve yasal haklarını korumak ve savunmak amacıyla gerekli olması halinde.',
        ],
      },
      {
        type: 'p',
        content: [
          'Sitenin kullanımı sırasında toplanan, kişisel bilgi içermeyen istatistiksel veriler; ziyaretçilere daha iyi bir deneyim sunmak amacıyla grup şirketlerimizle ve iş ortaklarımızla paylaşılabilir.',
        ],
      },
      { type: 'h2', text: 'Güvenlik' },
      {
        type: 'p',
        content: [
          'Kullanıcıların Site aracılığıyla sağladığı bilgiler saklı tutulur ve gizliliğin korunması için internet ortamının gerektirdiği koşullar içerisinde en üst düzey güvenlik sağlanmaya çalışılır. Bununla birlikte, internet ortamında hiçbir zaman tam ve mutlak güvenliğin sağlanamayacağı bilinmelidir. Şirketimiz, üçüncü şahısların yasal ya da yasal olmayan davranışları sonucu ortaya çıkabilecek zararlardan sorumlu tutulamaz. Sitemizi kullanarak, çevrimiçi servislerin kullanımı sırasında ortaya çıkabilecek riskleri kabul etmiş sayılırsınız.',
        ],
      },
      { type: 'h2', text: 'Diğer Sitelere Bağlantılar' },
      {
        type: 'p',
        content: [
          'Sitemiz, içeriği Şirketimiz tarafından denetlenmeyen başka internet sitelerine yönlendiren bağlantılar içerebilir. Bu sitelerin gizlilik uygulamaları işbu Politikadan farklı olabilir. Bağlantı verilen sitelerin toplayabileceği kişisel bilgilerin kullanımından veya ifşasından Şirketimiz sorumlu değildir. Dış bir siteye yönlendiren bağlantıya tıkladığınızda, ilgili site üçüncü kişiler tarafından hazırlanıp kontrol edildiğinden Şirketimizin sorumluluk alanı dışına çıkılmış olur.',
        ],
      },
      { type: 'h2', text: 'Fikri Mülkiyet Hakları' },
      {
        type: 'p',
        content: [
          'Sitemizde yer alan bilgi, materyal ve bunların düzenlenmesine ilişkin telif hakları ile tescilli marka, patent ve diğer fikri ve sınai mülkiyet hakları Şirketimize aittir ve Şirketimizin hakları saklıdır. Şirketimizden önceden izin alınmaksızın, sitemizin herhangi bir kısmı başka bir internet sitesinde kullanılamaz veya bağlantı kurulamaz.',
        ],
      },
      { type: 'h2', text: 'Çerezler' },
      {
        type: 'p',
        content: [
          'Sitemizi ziyaret ettiğinizde cihazınıza çerez (“cookie”) formatında bilgi yerleştirilebilir. Çerezler, içerik ve hizmetleri ilgi alanlarınıza göre düzenlememize olanak tanır. Çerezlerin yazılmasını önlemek veya kaydedilmeden önce uyarı almak için tarayıcı ayarlarınızı kullanabilirsiniz. Çerezlere ilişkin ayrıntılı bilgi için ',
          { link: { text: 'Çerez Politikamızı', href: '/cerez-politikasi/' } },
          ' inceleyebilirsiniz.',
        ],
      },
      { type: 'h2', text: 'Değişiklikler' },
      {
        type: 'p',
        content: [
          'Şirketimiz, işbu Gizlilik ve Güvenlik Politikası içeriğini dilediği zaman değiştirme hakkını saklı tutar. Siteyi kullanmaya devam etmeniz, bu metinde yapılacak her türlü düzenleme ve değişikliği kabul ettiğiniz anlamına gelir.',
        ],
      },
      { type: 'h2', text: 'İlgili Kişinin Hakları' },
      {
        type: 'p',
        content: [
          'Dilediğiniz zaman Şirketimize başvurarak kişisel verilerinizin işlenip işlenmediğini öğrenebilir, işlenmişse buna ilişkin bilgi talep edebilir, işlenme amacını öğrenebilir, yurt içinde veya yurt dışında aktarıldığı üçüncü kişileri öğrenebilir, eksik veya hatalı işlenmişse düzeltilmesini, KVKK’nın 7’nci maddesinde öngörülen şartlar çerçevesinde silinmesini veya yok edilmesini isteyebilir, otomatik sistemlerle analiz sonucu aleyhinize bir sonuç doğmasına itiraz edebilir ve kanuna aykırı işleme nedeniyle zarara uğramanız halinde zararın giderilmesini talep edebilirsiniz.',
        ],
      },
      {
        type: 'p',
        content: [
          'Bu haklarınıza ilişkin taleplerinizi, KVKK ve ilgili mevzuatta öngörülen usullere uygun olarak Şirketimize iletebilirsiniz. Detaylı bilgi için ',
          { link: { text: 'Kişisel Verilerin İşlenmesine İlişkin Aydınlatma Metni', href: '/kvkk-aydinlatma-metni/' } },
          '‘ni inceleyebilirsiniz.',
        ],
      },
      { type: 'updated', text: 'Son güncelleme: [27.07.2026]' },
    ],
  },

  'cerez-politikasi': {
    slug: 'cerez-politikasi',
    eyebrow: 'Kurumsal Politikalar',
    heroTitle: 'Çerez Politikası',
    documentTitle: 'Best Brands Enerji Çerez Aydınlatma Metni',
    heroImage: '/assets/heroes/politika-ve-ilkeler.webp',
    heroDesktopPos: '60% center',
    heroMobilePos: '77% 46%',
    blocks: [
      {
        type: 'p',
        content: [
          'İşbu Çerez Aydınlatma Metni, 6698 sayılı Kişisel Verilerin Korunması Kanunu’nun (“',
          { strong: 'Kanun' },
          '“) 10’uncu maddesi ile Aydınlatma Yükümlülüğünün Yerine Getirilmesinde Uyulacak Usul ve Esaslar Hakkında Tebliğ kapsamında, veri sorumlusu sıfatıyla ',
          { strong: '[Best Brands Grup Enerji Yatırım A.Ş.]' },
          ' (“',
          { strong: 'Şirket' },
          '“) tarafından hazırlanmıştır.',
        ],
      },
      {
        type: 'p',
        content: [
          'Çerezler, ziyaret ettiğiniz internet siteleri tarafından tarayıcınız aracılığıyla cihazınıza veya ağ sunucusuna kaydedilen küçük metin dosyalarıdır. Bu metnin amacı; internet sitemizde kullanılan çerezler aracılığıyla otomatik yolla elde edilen kişisel verilerin hangi amaçlarla işlendiği, hangi çerez türlerinin kullanıldığı ve bu çerezleri nasıl yönetebileceğiniz konularında sizi bilgilendirmektir.',
        ],
      },
      {
        type: 'p',
        content: [
          'İnternet sitemizde, zorunlu çerezler haricindeki çerezler için kullanıcıların açık rızası alınmakta ve kullanıcılara diledikleri zaman tercihlerini değiştirebilme imkânı sunulmaktadır. Kullanıcılar, sitemizdeki çerez yönetim paneli üzerinden zorunlu çerezler dışında kalan tüm çerez türleri için “açık” veya “kapalı” seçenekleriyle tercihlerini belirleyebilir ve bu tercihlerini istedikleri zaman güncelleyebilirler.',
        ],
      },
      { type: 'h2', text: 'İnternet Sitemizde Kullanılan Çerez Türleri' },
      {
        type: 'table',
        headers: ['Çerez Türü', 'Açıklama'],
        rows: [
          [
            [{ strong: 'Oturum Çerezleri' }],
            ['Siteyi kullanımınız sırasında geçerli olan, tarayıcınızı kapattığınızda silinen geçici çerezlerdir. Oturumun sürekliliğini sağlamak amacıyla kullanılır.'],
          ],
          [
            [{ strong: 'Kalıcı Çerezler' }],
            ['Tarayıcınızda saklanan ve siz silene kadar veya son kullanım tarihine ulaşana kadar geçerliliğini koruyan çerezlerdir. Tarayıcı kapatıldığında silinmez.'],
          ],
          [
            [{ strong: 'Birinci Taraf Çerezleri' }],
            ['Doğrudan ziyaret ettiğiniz internet sitesi (adres çubuğundaki alan adı) tarafından yerleştirilen çerezlerdir.'],
          ],
          [
            [{ strong: 'Üçüncü Taraf Çerezleri' }],
            ['Ziyaret ettiğiniz alan adından farklı bir alan adı tarafından (örneğin iş ortakları) yerleştirilen çerezlerdir.'],
          ],
          [
            [{ strong: 'Zorunlu (Kesinlikle Gerekli) Çerezler' }],
            ['İnternet sitemizin çalışması için zorunlu olan çerezlerdir. Oturum açma, form doldurma ve gizlilik tercihlerinin hatırlanması gibi talep ettiğiniz hizmetlerin yerine getirilebilmesi için kullanılır. Bu çerezler devre dışı bırakılamaz.'],
          ],
          [
            [{ strong: 'Performans Çerezleri' }],
            ['Ziyaretçi sayısının ölçülmesi ve site trafiğinin anonim olarak analiz edilmesi amacıyla kullanılır. Bu sayede sitemizin performansını ölçer ve iyileştiririz.'],
          ],
          [
            [{ strong: 'Hedefleme / Pazarlama Çerezleri' }],
            ['İş ortaklarımız aracılığıyla ilgi alanlarınıza göre profil oluşturulması ve size uygun içerik/reklam gösterilmesi amacıyla kullanılan üçüncü taraf çerezlerdir.'],
          ],
          [
            [{ strong: 'İşlevsel Çerezler' }],
            ['İnternet sitemizi daha işlevsel kılmak ve kişiselleştirmek (tercihlerinizin siteye tekrar girdiğinizde hatırlanması) amacıyla kullanılır.'],
          ],
          [
            [{ strong: 'Sınıflandırılmamış Çerezler' }],
            ['Henüz bir kategoriye atanmamış veya sınıflandırma süreci devam eden çerezlerdir.'],
          ],
        ],
      },
      { type: 'h2', text: 'İşlenen Kişisel Verilerin Amacı ve Hukuki Sebebi' },
      {
        type: 'p',
        content: [
          { strong: 'Zorunlu çerezler' },
          ', talep ettiğiniz bir bilgi toplumu hizmetinin (oturum açma, form doldurma, gizlilik tercihlerinin hatırlanması, ziyaretçi sayısının ölçülmesi) yerine getirilebilmesi amacıyla kullanılır. Bu çerezler aracılığıyla toplanan kişisel verileriniz, Kanun’un 5’inci maddesinin (2) numaralı fıkrasının (c) bendi (“bir sözleşmenin kurulması veya ifasıyla doğrudan doğruya ilgili olması”) ve (f) bendi (“ilgili kişinin temel hak ve özgürlüklerine zarar vermemek kaydıyla, veri sorumlusunun meşru menfaatleri için veri işlenmesinin zorunlu olması”) kapsamında işlenmektedir.',
        ],
      },
      {
        type: 'p',
        content: [
          { strong: 'Performans, hedefleme ve işlevsel çerezler' },
          ', site performansının ölçülmesi, deneyimin kişiselleştirilmesi ve ilgi alanlarınıza uygun içerik sunulması amacıyla kullanılır. Bu çerezler aracılığıyla toplanan kişisel verileriniz, Kanun’un 5’inci maddesinin (1) numaralı fıkrası kapsamında ',
          { strong: 'açık rızanızın alınması' },
          ' suretiyle işlenmektedir.',
        ],
      },
      {
        type: 'p',
        content: [
          'Kişisel verileriniz, internet sitemizi ziyaret etmeniz nedeniyle teknik iletişim dosyaları olan çerezler vasıtasıyla teknik ve otomatik yöntemlerle toplanmaktadır. Bu veriler, yukarıda belirtilen amaçlar doğrultusunda, çerezlerin çalışması için birlikte çalıştığımız iş ortaklarımıza ve kanunen yetkili kamu kurum ve kuruluşlarına, ilgili mevzuat kapsamında aktarılabilecektir.',
        ],
      },
      { type: 'h2', text: 'Kullanılan Çerezlere İlişkin Bilgiler' },
      {
        type: 'p',
        content: [
          'İnternet sitemizde kullanılan çerezlere ilişkin detaylı bilgiler aşağıdaki tabloda yer almaktadır. ',
          { em: '[Aşağıdaki satırları sitenizde fiilen kullanılan çerezlere göre güncelleyin. Google Analytics kullanıyorsanız _ga, _gid, _gat çerezleri örnek olarak bırakılmıştır.]' },
        ],
      },
      {
        type: 'table',
        headers: ['Servis Sağlayıcı', 'Çerez Adı', 'Amaç', 'Tür', 'Saklama Süresi'],
        rows: [
          [
            ['[bestbrandsenerji.com]'],
            ['bbe_cerez_onay'],
            ['Çerez tercihlerinizin hatırlanması amacıyla kullanılan zorunlu çerezdir.'],
            ['İşlevsellik'],
            ['1 Yıl'],
          ],
          [
            ['Google'],
            ['_ga'],
            ['Ziyaretçileri ayırt etmek ve anonim istatistik üretmek amacıyla kullanılır.'],
            ['Performans'],
            ['2 Yıl'],
          ],
          [
            ['Google'],
            ['_gid'],
            ['Ziyaretçileri ayırt etmek amacıyla kullanılır.'],
            ['Performans'],
            ['1 Gün'],
          ],
          [
            ['Google'],
            ['_gat'],
            ['İstek oranını sınırlandırmak (trafik ölçümü) amacıyla kullanılır.'],
            ['Performans'],
            ['1 Dakika'],
          ],
        ],
      },
      { type: 'h2', text: 'Çerez Kullanımının Engellenmesi' },
      {
        type: 'p',
        content: [
          'Tarayıcınızın ayarlarını değiştirerek çerezlere ilişkin tercihlerinizi kişiselleştirebilir, çerezleri engelleyebilir veya silebilirsiniz. Tarayıcı üreticilerinin bu konudaki yardım sayfalarına aşağıdan ulaşabilirsiniz:',
        ],
      },
      {
        type: 'table',
        rows: [
          [
            ['Google Chrome'],
            [{ link: { text: 'https://support.google.com/chrome/answer/95647', href: 'https://support.google.com/chrome/answer/95647', external: true } }],
          ],
          [
            ['Mozilla Firefox'],
            [{ link: { text: 'https://support.mozilla.org/tr/kb/cerezler-web-sitelerinin-bilgisayarinizda-depol', href: 'https://support.mozilla.org/tr/kb/cerezler-web-sitelerinin-bilgisayarinizda-depol', external: true } }],
          ],
          [
            ['Safari'],
            [{ link: { text: 'https://support.apple.com/tr-tr/guide/safari/sfri11471/mac', href: 'https://support.apple.com/tr-tr/guide/safari/sfri11471/mac', external: true } }],
          ],
          [
            ['Microsoft Edge'],
            [{ link: { text: 'https://support.microsoft.com/tr-tr/microsoft-edge', href: 'https://support.microsoft.com/tr-tr/microsoft-edge', external: true } }],
          ],
          [
            ['Opera'],
            [{ link: { text: 'https://help.opera.com/en/latest/web-preferences/', href: 'https://help.opera.com/en/latest/web-preferences/', external: true } }],
          ],
        ],
      },
      { type: 'h2', text: 'Çerezlere İlişkin Haklarınız' },
      {
        type: 'p',
        content: [
          'Çerezler aracılığıyla işlenen kişisel verilerinize ilişkin haklarınız, Kanun’un ilgili kişinin haklarını düzenleyen 11’inci maddesinden kaynaklanmaktadır. Bu kapsamdaki taleplerinizi, Veri Sorumlusuna Başvuru Usul ve Esasları Hakkında Tebliğ uyarınca, internet sitemizde yer alan başvuru formunu doldurarak posta yoluyla adresimize veya sistemimizde kayıtlı e-posta adresiniz üzerinden aşağıdaki e-posta adresimize iletebilirsiniz.',
        ],
      },
      { type: 'h2', text: 'Veri Sorumlusu' },
      {
        type: 'kvList',
        rows: [
          { label: 'Ünvan', value: 'Best Brands Grup Enerji Yatırım A.Ş.' },
          { label: 'Adres', value: 'Rüzgarlıbahçe Mahallesi Şehit Topçu Yzb.Sinan EROĞLU Caddesi No:6 / -2 , Kavacık / BEYKOZ / İSTANBUL' },
          { label: 'Telefon', value: '+90 216 606 4071' },
          { label: 'E-posta', value: 'info@bestbrandsenerji.com' },
        ],
      },
      {
        type: 'p',
        content: [
          'Şirketimiz tarafından hazırlanan işbu Çerez Aydınlatma Metni, kişisel veri uygulamalarımızdaki değişikliklere paralel olarak periyodik şekilde güncellenebilir. Metinde önemli bir değişiklik yapılması durumunda, başta internet sitemiz olmak üzere gerekli bilgilendirmeler yapılacaktır.',
        ],
      },
      { type: 'updated', text: 'Son güncelleme: [27.07.2026]' },
    ],
  },

  'kvkk-aydinlatma-metni': {
    slug: 'kvkk-aydinlatma-metni',
    eyebrow: 'Kişisel Verilerin Korunması',
    heroTitle: 'KVKK Aydınlatma Metni',
    documentTitle: 'Kişisel Verilerin İşlenmesine İlişkin Aydınlatma Metni',
    heroImage: '/assets/heroes/kurumsal-yonetim.webp',
    heroDesktopPos: '60% center',
    heroMobilePos: '78% 52%',
    blocks: [
      {
        type: 'p',
        content: [
          'Şirketimiz, 6698 sayılı Kişisel Verilerin Korunması Kanunu (“',
          { strong: 'KVKK' },
          '“) ve bu Kanuna bağlı olarak yürürlüğe konulan ikincil düzenlemelere (yönetmelik, tebliğ, genelge) ile Kişisel Verileri Koruma Kurulu tarafından alınan bağlayıcı kararlara uygun olarak kişisel verilerinizin işlenmesine ve korunmasına büyük önem vermektedir. İşbu Aydınlatma Metni, veri sorumlusu sıfatıyla ',
          { strong: '[Best Brands Grup Enerji Yatırım A.Ş.]' },
          ' (“',
          { strong: 'Şirket' },
          '“) tarafından, KVKK’nın 10’uncu maddesinde düzenlenen aydınlatma yükümlülüğünün yerine getirilmesi amacıyla hazırlanmıştır.',
        ],
      },
      { type: 'h2', text: 'Veri Sorumlusunun Kimliği ve İletişim Bilgileri' },
      {
        type: 'kvList',
        rows: [
          { label: 'Veri Sorumlusu', value: 'Best Brands Grup Enerji Yatırım A.Ş.' },
          { label: 'VKN / MERSİS No', value: '1660640418' },
          { label: 'Adres', value: 'Rüzgarlıbahçe Mahallesi Şehit Topçu Yzb.Sinan EROĞLU Caddesi No:6 / -2 , Kavacık / BEYKOZ / İSTANBUL' },
          { label: 'Telefon', value: '+90 216 606 4071' },
          { label: 'E-posta', value: 'info@bestbrandsenerji.com' },
          { label: 'KEP Adresi', value: 'bestbrandsgrupenerji@hs01.kep.tr' },
        ],
      },
      { type: 'h2', text: 'Kişisel Verilerin İşlenme Amaçları' },
      {
        type: 'p',
        content: [
          'Kişisel verileriniz, KVKK’da öngörülen sınırlar çerçevesinde; hukuka ve dürüstlük kurallarına uygun, doğru ve gerektiğinde güncel, belirli, açık ve meşru amaçlar için, işlendikleri amaçla bağlantılı, sınırlı ve ölçülü olarak aşağıdaki amaçlarla işlenmektedir:',
        ],
      },
      {
        type: 'ul',
        items: [
          'Şirketimizin ticari ve iş faaliyetlerinin ilgili mevzuata ve Şirket politikalarına uygun şekilde yürütülmesi,',
          'Şirketimizin kısa, orta ve uzun vadeli ticari politikalarının belirlenmesi, planlanması ve icrası,',
          'İnsan kaynakları süreçlerinin planlanması ve yürütülmesi,',
          'Mevzuattan doğan yükümlülüklerin yerine getirilmesi,',
          'Müşteri, yatırımcı ve paydaş ilişkilerinin ile kurumsal ilişkilerin yönetilmesi,',
          'Şirketimizle iş ilişkisi içerisinde olan gerçek ve tüzel kişilerin hukuki ve ticari güvenliğinin sağlanması,',
          'Talep, öneri ve şikâyetlerin değerlendirilmesi ve ilgili kişilerle iletişime geçilmesi,',
          'Yatırımcı ilişkileri, halka arz süreçleri ve sermaye piyasası mevzuatı kapsamındaki yükümlülüklerin yerine getirilmesi,',
          'Bilgi güvenliği süreçlerinin yürütülmesi ile internet sitemizin işletilmesi ve iyileştirilmesi.',
        ],
      },
      { type: 'h2', text: 'İşlenen Kişisel Verilerin Aktarılması' },
      {
        type: 'p',
        content: [
          'Kişisel verileriniz, yukarıda belirtilen amaçlar kapsamında ve KVKK’nın 8’inci ve 9’uncu maddelerinde öngörülen kişisel veri işleme şartları çerçevesinde; kanunen yetkili kamu kurum ve kuruluşlarına, yargı ve idari makamlara, mevzuatın izin verdiği hallerde iş ortaklarımıza, tedarikçilerimize, danışmanlarımıza, hissedarlarımıza, iştiraklerimize ve bağlı ortaklıklarımıza, hizmet aldığımız veya hizmet verdiğimiz üçüncü kişilere aktarılabilecektir. Aktarım süreci boyunca ve sonrasında veri güvenliğinin sağlanması için gerekli her türlü teknik ve idari tedbir alınmaktadır.',
        ],
      },
      { type: 'h2', text: 'Kişisel Veri Toplamanın Yöntemi ve Hukuki Sebebi' },
      {
        type: 'p',
        content: [
          'Kişisel verileriniz; genel müdürlük birimleri, internet sitesi, e-posta, iletişim ve başvuru formları, dijital mesajlaşma platformları, sosyal medya mecraları ve benzeri kanallar aracılığıyla, otomatik ya da otomatik olmayan yöntemlerle, sözlü, yazılı, fiziki veya elektronik ortamda toplanmaktadır.',
        ],
      },
      {
        type: 'p',
        content: [
          'Kişisel verileriniz, talebinize bağlı olarak KVKK’nın 5’inci maddesinin 1’inci fıkrasında yer alan açık rızanızın bulunması ya da 5’inci maddesinin 2’nci fıkrasında öngörülen (kanunlarda açıkça öngörülmesi, bir sözleşmenin kurulması veya ifası, hukuki yükümlülüğün yerine getirilmesi, meşru menfaat gibi) hukuka uygunluk sebeplerine dayalı olarak işlenmektedir. Açık rızaya dayalı işlemede rızanızı geri almanız halinde ve başka bir işleme şartı bulunmuyorsa, kişisel verileriniz silinecek, yok edilecek veya anonim hale getirilecektir.',
        ],
      },
      { type: 'h2', text: 'Veri Sahibi (İlgili Kişi) Olarak Haklarınız' },
      {
        type: 'p',
        content: [
          'KVKK’nın 11’inci maddesi uyarınca, veri sahibi olarak Şirketimize başvurarak aşağıdaki haklarınızı kullanabilirsiniz:',
        ],
      },
      {
        type: 'ul',
        items: [
          'Kişisel verinizin işlenip işlenmediğini öğrenme,',
          'İşlenmişse buna ilişkin bilgi talep etme,',
          'İşlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme,',
          'Yurt içinde veya yurt dışında aktarıldığı üçüncü kişileri bilme,',
          'Eksik veya yanlış işlenmişse düzeltilmesini isteme,',
          'KVKK’da öngörülen şartlar çerçevesinde silinmesini veya yok edilmesini isteme,',
          'Düzeltme, silme ve yok etme işlemlerinin aktarıldığı üçüncü kişilere bildirilmesini isteme,',
          'Münhasıran otomatik sistemlerle analiz edilmesi suretiyle aleyhinize bir sonuç doğmasına itiraz etme,',
          'Kanuna aykırı işleme nedeniyle zarara uğramanız halinde zararın giderilmesini talep etme.',
        ],
      },
      { type: 'h2', text: 'Başvuru Yöntemi' },
      {
        type: 'p',
        content: [
          'KVKK’nın 13’üncü maddesinin 1’inci fıkrası gereğince, yukarıda belirtilen haklarınıza ilişkin taleplerinizi; yazılı olarak veya Şirketimize daha önce bildirdiğiniz ve sistemimizde kayıtlı bulunan elektronik posta adresiniz üzerinden ',
          { strong: '[kvkk@bestbrandsenerji.com]' },
          ' adresine ya da ',
          { strong: '[Şirket açık adresi]' },
          ' adresine iletebilirsiniz.',
        ],
      },
      {
        type: 'p',
        content: [
          'Başvurunuzda; adınız-soyadınız ve başvuru yazılı ise imzanız, T.C. kimlik numaranız (yabancı iseniz uyruğunuz, pasaport veya kimlik numaranız), tebligata esas yerleşim yeri veya iş yeri adresiniz, varsa bildirime esas elektronik posta adresiniz ve telefon numaranız ile talep konunuzun yer alması gerekmektedir.',
        ],
      },
      {
        type: 'p',
        content: [
          'Şirketimiz, talebinizi niteliğine göre en kısa sürede ve en geç otuz gün içinde ücretsiz olarak sonuçlandıracaktır. Ancak işlemin ayrıca bir maliyet gerektirmesi halinde, Kişisel Verileri Koruma Kurulu tarafından belirlenen tarifedeki ücret alınabilecektir.',
        ],
      },
      { type: 'updated', text: 'Son güncelleme: [27.07.2026]' },
    ],
  },
};

export function isLegalPage(slug: string): slug is LegalPageEntry['slug'] {
  return Object.hasOwn(LEGAL_PAGES, slug);
}
