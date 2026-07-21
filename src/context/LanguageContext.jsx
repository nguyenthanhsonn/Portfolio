import React, { createContext, useContext, useState } from 'react';

const LanguageContext = createContext();

export const translations = {
  en: {
    nav: {
      about: 'About',
      projects: 'Projects',
      articles: 'Articles',
      contacts: 'Contacts',
    },
    hero: {
      title1: 'Back-end',
      title2: 'Developer',
      projectsBtn: 'Projects',
      tagline: 'My goal is to <i>write maintainable, clean</i> and <i>understandable code</i> to make software development enjoyable and scalable.',
      viewCode: 'Detail',
      previous: 'Previous',
      next: 'Next',
    },
    about: {
      tag: '... /About me ...',
      introPrefix: "Hello! I'm Son, I'm a ",
      introHighlight: 'Back-end developer',
      favoriteTech: 'Some of my favorite technologies, topics, or tools that I worked with.',
      avatarLabel: 'Son Nguyen — Backend Developer',
    },
    journey: {
      title: 'JOURNEY',
      label: 'Journey',
      summary: '1 freelance · 2 personal projects',
      present: 'present',
      client: null
    },
    footer: {
      tag: '... /Get in touch ...',
      heading: "Let's build something scalable together.",
      sendEmail: 'Contact',
      copyright: 'Son Nguyen. All rights reserved.',
      backToTop: 'Back to top',
    },
    brand: {
      firstName: 'Son',
      lastName: 'Nguyen'
    },
    contactForm: {
      title: 'Get In Touch',
      nameLabel: 'Your Name',
      emailLabel: 'Your Email',
      msgLabel: 'Your Message',
      sendBtn: 'Send Message',
      cancelBtn: 'Cancel',
      placeholderName: 'Enter your name...',
      placeholderEmail: 'Enter your email...',
      placeholderMsg: 'Type your message here...'
    },
    modal: {
      problem: 'The Problem',
      role: 'Role',
      techStack: 'Tech Stack',
      highlights: 'Key Highlights',
      githubLink: 'View on GitHub',
      close: 'Close'
    },
    projects: [
      {
        tag: "NestJS / PostgreSQL / PayOS",
        title: "CINEPRO - Online Movie Ticket Booking System",
        desc: "API backend for movie theater: ticket booking, payment gateway, real-time schedule management.",
        problem: "Building a complete ticket booking system, resolving double-booking race conditions when multiple users transact simultaneously, integrating automated payments and electronic tickets.",
        role: "Solo project",
        techStack: ["NestJS", "TypeScript", "PostgreSQL", "TypeORM", "Docker", "Nginx"],
        highlights: [
          "Designed a temporary seat-locking mechanism during checkout, avoiding race conditions for concurrent bookings.",
          "Multi-layered authentication: JWT + refresh tokens + Google OAuth2, role-based access control (RBAC) with 3 roles (Admin/Staff/User).",
          "Integrated PayOS gateway: invoice generation, webhook processing, and transaction status synchronization.",
          "Automated QR ticket generation, email delivery, and staff counter check-in via QR verify endpoint.",
          "Production-ready deployment: PostgreSQL primary/replica database architecture, load-balanced API instances via Docker Compose and Nginx."
        ],
        github: "https://github.com/nguyenthanhsonn/Cinema",
        image: "/images/cinepro.png"
      },
      {
        tag: "NestJS / Prisma / Socket.IO",
        title: "CSMTS - Student Performance Evaluation System",
        desc: "Full-stack system managing multi-level student academic and performance evaluation workflows.",
        problem: "Digitizing manual paper-based processes: Student self-evaluation → Class monitor/Teacher review → Final Admin sign-off.",
        role: "Backend Lead (NestJS/Prisma) in full-stack team",
        techStack: ["NestJS", "Prisma", "PostgreSQL/Supabase", "Socket.IO", "JWT"],
        highlights: [
          "Designed state-machine workflow architecture: draft → submitted → class_approved → finalized/rejected.",
          "Role-based routing & security with unique business logic for Students, Counselors, and Administrators.",
          "Segmented calculations for self-declared score vs official approved score to ensure auditability.",
          "Real-time event notification delivery via Socket.IO whenever a evaluation sheet changes state.",
          "API batch operations (bulk-approve and filter-based finalization) to handle mass student records efficiently."
        ],
        github: "https://github.com/nguyenthanhsonn/Comprehensive-Student-Management-and-Training-System-CSMTS-",
        image: "/images/csmts.png"
      },
      {
        tag: "NestJS / MySQL / Socket.io",
        title: "Social Network & Real-time Chat Application",
        desc: "Social media platform with integrated real-time instant messaging and optimized query performance.",
        problem: "Building an integrated chat & social platform, ensuring conversation lists load efficiently and correctly even for new connections with zero chat history.",
        role: "Solo project",
        techStack: ["NestJS", "MySQL", "TypeORM", "Socket.io", "Passport JWT"],
        highlights: [
          "Refactored conversation queries: combined active rooms and newly established matches (empty chat logs), sorted by activity time.",
          "Optimized NestJS/TypeORM QueryBuilder queries to eliminate the N+1 database loading performance bottleneck.",
          "Response serialization via class-transformer DTOs to securely exclude sensitive fields by design.",
          "Real-time follow system, rich post sharing (likes/saves), and live socket notification alerts.",
          "Clean Domain-Driven Modular architecture (chats, users, rooms, posts) facilitating scalability."
        ],
        github: "https://github.com/nguyenthanhsonn/Connection",
        image: "/images/social_network.png"
      }
    ]
  },
  vi: {
    nav: {
      about: 'Về tôi',
      projects: 'Dự án',
      articles: 'Bài viết',
      contacts: 'Liên hệ',
    },
    hero: {
      title1: 'Back-end',
      title2: 'Developer',
      projectsBtn: 'Dự án',
      tagline: 'Mục tiêu của tôi là <i>viết mã nguồn sạch, dễ bảo trì</i> và <i>dễ hiểu</i> giúp việc phát triển phần mềm hiệu quả và tối ưu.',
      viewCode: 'Chi tiết',
      previous: 'Trước',
      next: 'Tiếp',
    },
    about: {
      tag: '... /Về bản thân ...',
      introPrefix: 'Xin chào! Tôi là Sơn, tôi là một ',
      introHighlight: 'Lập trình viên Back-end (Back-end Developer)',
      favoriteTech: 'Một số công nghệ, công cụ chính mà tôi chuyên sâu và yêu thích.',
      avatarLabel: 'Sơn Nguyễn — Backend Developer',
    },
    journey: {
      title: 'HÀNH TRÌNH',
      label: 'Hành trình',
      summary: '1 freelance · 2 dự án cá nhân',
      present: 'hiện tại',
      client: null
    },
    footer: {
      tag: '... /Liên hệ hợp tác ...',
      heading: 'Cùng nhau xây dựng hệ thống Back-end hiệu năng cao và mở rộng.',
      sendEmail: 'Liên hệ',
      copyright: 'Sơn Nguyễn. Bảo lưu mọi quyền.',
      backToTop: 'Về đầu trang',
    },
    brand: {
      firstName: 'Sơn',
      lastName: 'Nguyễn'
    },
    contactForm: {
      title: 'Liên Hệ Hợp Tác',
      nameLabel: 'Họ và tên',
      emailLabel: 'Địa chỉ Email',
      msgLabel: 'Lời nhắn',
      sendBtn: 'Gửi tin nhắn',
      cancelBtn: 'Hủy',
      placeholderName: 'Nhập họ và tên...',
      placeholderEmail: 'Nhập địa chỉ email...',
      placeholderMsg: 'Nhập nội dung lời nhắn...'
    },
    modal: {
      problem: 'Bài toán giải quyết',
      role: 'Vai trò',
      techStack: 'Công nghệ sử dụng',
      highlights: 'Đặc điểm nổi bật',
      githubLink: 'Xem mã nguồn GitHub',
      close: 'Đóng'
    },
    projects: [
      {
        tag: "NestJS / PostgreSQL / PayOS",
        title: "CINEPRO - Hệ thống đặt vé xem phim trực tuyến",
        desc: "API backend cho rạp chiếu phim: đặt vé, thanh toán, quản lý suất chiếu real-time.",
        problem: "Xây dựng hệ thống đặt vé xem phim hoàn chỉnh, xử lý được vấn đề đặt trùng ghế khi nhiều user cùng thao tác, tích hợp thanh toán và phát hành vé điện tử tự động.",
        role: "Solo project",
        techStack: ["NestJS", "TypeScript", "PostgreSQL", "TypeORM", "Docker", "Nginx"],
        highlights: [
          "Thiết kế cơ chế lock ghế tạm thời (seat locking) khi user đặt vé, tránh race condition khi nhiều người chọn cùng 1 ghế.",
          "Auth đa lớp: JWT + refresh token + Google OAuth2, phân quyền RBAC 3 role (Admin/Staff/User).",
          "Tích hợp payment gateway PayOS: tạo link thanh toán, xử lý webhook, đồng bộ trạng thái booking.",
          "Tự động sinh vé QR, gửi email, hỗ trợ check-in tại quầy qua verify QR.",
          "Deploy production-ready: PostgreSQL primary/replica, 2 instance API + Nginx load balancer qua Docker Compose."
        ],
        github: "https://github.com/nguyenthanhsonn/Cinema",
        image: "/images/cinepro.png"
      },
      {
        tag: "NestJS / Prisma / Socket.IO",
        title: "CSMTS - Hệ thống quản lý đánh giá rèn luyện sinh viên",
        desc: "Full-stack system quản lý quy trình đánh giá rèn luyện với workflow duyệt đa cấp.",
        problem: "Số hóa quy trình sinh viên tự đánh giá → ban cán sự/CVHT duyệt cấp lớp → admin phê duyệt cuối, thay thế quy trình giấy tờ thủ công.",
        role: "Backend (NestJS/Prisma) trong team full-stack",
        techStack: ["NestJS", "Prisma", "PostgreSQL/Supabase", "Socket.IO", "JWT"],
        highlights: [
          "Thiết kế state machine cho workflow duyệt: draft → submitted → class_approved → finalized/rejected.",
          "Phân quyền 3 role với business logic riêng biệt: student, class_council, admin.",
          "Tách bạch rõ 2 loại điểm (studentScore tự chấm vs classScore chính thức) để tránh nhầm lẫn khi tính toán.",
          "Realtime notification qua Socket.IO khi trạng thái phiếu đánh giá thay đổi.",
          "API bulk-approve và finalize-by-filter cho admin xử lý hàng loạt."
        ],
        github: "https://github.com/nguyenthanhsonn/Comprehensive-Student-Management-and-Training-System-CSMTS-",
        image: "/images/csmts.png"
      },
      {
        tag: "NestJS / MySQL / Socket.io",
        title: "Social Network & Real-time Chat Application",
        desc: "Mạng xã hội tích hợp chat real-time, tối ưu hiệu năng truy vấn.",
        problem: "Xây dựng hệ thống chat + social network kết hợp, đảm bảo danh sách hội thoại load nhanh và chính xác kể cả khi user chưa từng nhắn tin (mới follow nhau).",
        role: "Solo project",
        techStack: ["NestJS", "MySQL", "TypeORM", "Socket.io", "Passport JWT"],
        highlights: [
          "Refactor smart conversation list: gộp cả room có tin nhắn và room mới kết nối (chưa chat), sort theo hoạt động gần nhất.",
          "Tối ưu QueryBuilder để tránh N+1 query khi load danh sách hội thoại + tin nhắn cuối.",
          "Response serialization bằng DTO để ẩn field nhạy cảm (password, ...) — security by design.",
          "Follow system + Post (like, save) + notification real-time qua WebSocket.",
          "Modular architecture theo domain (chats, users, room, posts) dễ scale."
        ],
        github: "https://github.com/nguyenthanhsonn/Connection",
        image: "/images/social_network.png"
      }
    ]
  }
};

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState('en');

  const t = translations[lang];

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
