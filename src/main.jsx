import { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Footer from './components/Footer';
import About, { TrustStrip } from './components/About';
import Process from './components/Process';
import Why from './components/Why';
import Quote from './components/Quote';
import Lawyers from './components/Lawyers';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import AboutPage from './components/AboutPage';

const BRAND = {
  name: 'TRELAW',
  phone: '028 0000 0000',
  address: 'TP. Hồ Chí Minh, Việt Nam',
  email: 'contact@trelaw.vn',
};

const THEME_STORAGE_KEY = 'trelaw-theme';

function getSavedTheme() {
  try {
    return window.localStorage.getItem(THEME_STORAGE_KEY) === 'dark' ? 'dark' : 'light';
  } catch (error) {
    console.warn('Unable to read the saved theme preference.', error);
    return 'light';
  }
}

const brandPhoneLink = `tel:+84${BRAND.phone.replace(/\D/g, '').slice(1)}`;

const services = [
  {
    number: '01',
    icon: 'briefcase',
    title: 'Pháp lý doanh nghiệp',
    description:
      'Từ thành lập, quản trị nội bộ đến tái cấu trúc — nền tảng pháp lý vững chắc cho mọi giai đoạn phát triển.',
    link: 'Tìm hiểu dịch vụ',
  },
  {
    number: '02',
    icon: 'document',
    title: 'Hợp đồng & giao dịch',
    description:
      'Soạn thảo, rà soát và đàm phán hợp đồng để bảo vệ tối đa quyền lợi trong từng giao dịch.',
    link: 'Tìm hiểu dịch vụ',
  },
  {
    number: '03',
    icon: 'scales',
    title: 'Tranh tụng & giải quyết tranh chấp',
    description:
      'Đại diện và bảo vệ quyền lợi của bạn bằng chiến lược thực tiễn, quyết đoán và hiệu quả.',
    link: 'Tìm hiểu dịch vụ',
  },
  {
    number: '04',
    icon: 'home',
    title: 'Đầu tư & bất động sản',
    description:
      'Thẩm định pháp lý, tư vấn đầu tư và đồng hành trong các thương vụ bất động sản phức tạp.',
    link: 'Tìm hiểu dịch vụ',
  },
];

const processSteps = [
  {
    number: '01',
    icon: 'phone',
    title: 'Tiếp nhận & lắng nghe',
    description: 'Ghi nhận nhu cầu, mục tiêu và những vướng mắc pháp lý bạn đang gặp phải.',
  },
  {
    number: '02',
    icon: 'document',
    title: 'Rà soát hồ sơ',
    description: 'Luật sư nghiên cứu tài liệu, xác định rủi ro và làm rõ các thông tin cần thiết.',
  },
  {
    number: '03',
    icon: 'scales',
    title: 'Thống nhất phương án',
    description:
      'Trình bày hướng xử lý, phạm vi công việc, chi phí và thời gian dự kiến minh bạch.',
  },
  {
    number: '04',
    icon: 'check',
    title: 'Triển khai & cập nhật',
    description: 'Thực hiện công việc theo thỏa thuận, chủ động cập nhật tiến độ đến khi hoàn tất.',
  },
];

const reasons = [
  {
    icon: 'receipt',
    title: 'Minh bạch chi phí',
    description:
      'Phạm vi công việc, mức phí và các mốc thanh toán được thống nhất trước khi triển khai.',
  },
  {
    icon: 'shield',
    title: 'Bảo mật thông tin',
    description:
      'Hồ sơ và nội dung trao đổi được quản lý cẩn trọng, bảo mật theo nguyên tắc nghề nghiệp.',
  },
  {
    icon: 'badge',
    title: 'Chuyên môn & uy tín',
    description:
      'Luật sư phù hợp được phân công theo từng lĩnh vực, theo sát hồ sơ và chịu trách nhiệm rõ ràng.',
  },
];

const lawyers = [
  {
    name: 'Nguyễn Minh Khuê',
    role: 'Luật sư điều hành',
    experience: '15+ năm kinh nghiệm',
    expertise: 'Doanh nghiệp · Đầu tư',
    image:
      'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=800&q=85',
    alt: 'Chân dung luật sư Nguyễn Minh Khuê',
  },
  {
    name: 'Trần Quốc Bảo',
    role: 'Luật sư thành viên',
    experience: '12+ năm kinh nghiệm',
    expertise: 'Tranh tụng · Thương mại',
    image:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=85',
    alt: 'Chân dung luật sư Trần Quốc Bảo',
  },
  {
    name: 'Lê Thu Hà',
    role: 'Luật sư thành viên',
    experience: '10+ năm kinh nghiệm',
    expertise: 'Hợp đồng · Lao động',
    image:
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=85',
    alt: 'Chân dung luật sư Lê Thu Hà',
  },
];

const faqs = [
  {
    question: 'Buổi tư vấn ban đầu có mất phí không?',
    answer:
      'Buổi trao đổi đầu tiên kéo dài khoảng 30 phút hoàn toàn miễn phí. Luật sư sẽ lắng nghe, đánh giá sơ bộ vấn đề và đề xuất hướng xử lý phù hợp.',
  },
  {
    question: 'Tôi có thể nhận tư vấn từ xa không?',
    answer:
      'Có. Chúng tôi hỗ trợ tư vấn qua điện thoại, video call và email trên toàn quốc. Hồ sơ được tiếp nhận và bảo mật theo cùng một quy trình chuyên nghiệp.',
  },
  {
    question: 'Thông tin của tôi có được bảo mật không?',
    answer:
      'Bảo mật thông tin khách hàng là nguyên tắc nghề nghiệp cốt lõi. Mọi thông tin và tài liệu bạn chia sẻ đều được giữ kín tuyệt đối theo quy định pháp luật.',
  },
];

function App() {
  const [isAboutPage, setIsAboutPage] = useState(false);
  const [theme, setTheme] = useState(getSavedTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', theme === 'dark' ? '#0b1319' : '#102a36');
  }, [theme]);

  function toggleTheme() {
    const nextTheme = theme === 'light' ? 'dark' : 'light';
    document.documentElement.dataset.theme = nextTheme;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', nextTheme === 'dark' ? '#0b1319' : '#102a36');
    setTheme(nextTheme);

    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
    } catch (error) {
      console.warn('Unable to save the theme preference.', error);
    }
  }

  useEffect(() => {
    const syncRoute = () => setIsAboutPage(window.location.hash === '#about');
    syncRoute();
    window.addEventListener('hashchange', syncRoute);
    return () => window.removeEventListener('hashchange', syncRoute);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );

    document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [isAboutPage]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [isAboutPage]);

  if (isAboutPage) {
    return (
      <>
        <Header brand={BRAND} activePage="about" theme={theme} onToggleTheme={toggleTheme} />
        <main>
          <AboutPage brand={BRAND} />
          <Lawyers lawyers={lawyers} />
          <Contact brand={BRAND} phoneLink={brandPhoneLink} />
        </main>
        <Footer brand={BRAND} phoneLink={brandPhoneLink} />
      </>
    );
  }

  return (
    <>
      <Header brand={BRAND} theme={theme} onToggleTheme={toggleTheme} />
      <main>
        <Hero brand={BRAND} />
        <TrustStrip />
        <About brand={BRAND} />
        <Services services={services} />
        <Process steps={processSteps} />
        <Why reasons={reasons} />
        <Quote brand={BRAND} />
        <Lawyers lawyers={lawyers} />
        <FAQ faqs={faqs} />
        <Contact brand={BRAND} phoneLink={brandPhoneLink} />
      </main>
      <Footer brand={BRAND} phoneLink={brandPhoneLink} />
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
