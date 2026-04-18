"use client";
import Link from "next/link";
import useEqualHeight from "@/components/useEqualHeight";

const teamMembers = [
  {
    name: "Bryan Tamburrino, MSBA",
    role: "Founder & CEO",
    img: "/assets/images/employee/1.jpeg",
    linkedin: "https://www.linkedin.com/in/bryan-tamburrino/",
    bio: "Bryan is the Founder of WebCodeZen, a Zoho Advanced Partner specializing in CRM implementation, business automation, and system integration. With a background in corporate operations across multiple industries, he designs connected systems that streamline operations, centralize data, and improve visibility — spanning CRM deployment, workflow automation, analytics, and custom system design. Alumnus of Post University and Quinnipiac University; Certified U.S. and State of Connecticut contractor.",
  },
  {
    name: "Garvit Dudeja",
    role: "Senior Full Stack Developer",
    img: "/assets/images/employee/3.jpeg",
    linkedin: "https://www.linkedin.com/in/garvit-dudeja/",
    bio: "Garvit is a Senior Full Stack Developer at WebCodeZen, specializing in CRM development, business automation, and system integration within the Zoho ecosystem. He builds scalable applications, custom workflows, and integrated systems across frontend and backend environments — with expertise in React, Next.js, MongoDB, API integrations, and automation-driven architecture. Bachelor's in Computer Science from Panjab University.",
  },
  {
    name: "Takiya Green",
    role: "Technical Writing Specialist",
    img: "/assets/images/employee/2.jpeg",
    linkedin: "https://www.linkedin.com/in/takiya-green/",
    bio: "Takiya is a Technical Writing and Business Analysis Specialist at WebCodeZen, focusing on structured documentation, analytical reporting, and research-driven insights. She ensures accuracy, consistency, and alignment between complex data, operational processes, and written deliverables — with experience across contract analysis, program administration, and research documentation. Pursuing a BBA in Non-Profit / Public / Organizational Management at Southern New Hampshire University.",
  },
  {
    name: "Yahya Durrani",
    role: "Sales & Business Development Specialist",
    img: "/assets/images/employee/4.jpeg",
    linkedin: "https://www.linkedin.com/in/yahya-durrani-8174b4287/",
    bio: "Yahya is a Sales and Business Development Specialist at WebCodeZen, focusing on outbound strategy, lead generation, and revenue growth across SaaS and technology-driven solutions. He leads outbound initiatives including cold email campaigns, prospect scoring, and qualification processes designed to build strong sales pipelines. Experience spans B2B sales, business development, and entrepreneurial ventures. Pursuing a Marketing degree with a Finance focus at Bentley University.",
  },
];

export default function AboutTeamSection() {
  const gridRef = useEqualHeight<HTMLDivElement>(".about-team-card");
  return (
    <section className="tj-team-section section-gap">
      <style>{`
        .about-team-card {
          position: relative;
          border-radius: 14px;
          overflow: hidden;
          background: rgba(250, 251, 251, 0.04);
          border: 1px solid rgba(250, 251, 251, 0.08);
          transition: border-color 0.3s ease, transform 0.3s ease;
          display: flex;
          flex-direction: column;
        }
        .about-team-card:hover {
          border-color: var(--tj-color-theme-primary);
          transform: translateY(-4px);
        }
        .about-team-card-img {
          position: relative;
          width: 100%;
          aspect-ratio: 4 / 5;
          overflow: hidden;
          background: #0f0f0f;
        }
        .about-team-card-img img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.5s ease;
        }
        .about-team-card:hover .about-team-card-img img {
          transform: scale(1.05);
        }
.about-team-card-content {
          padding: 22px 22px 24px;
          text-align: center;
        }
        .about-team-card-name {
          font-size: 18px;
          font-weight: 600;
          margin: 0 0 6px;
          color: var(--tj-color-heading-primary);
        }
        .about-team-card-name a {
          color: inherit;
          text-decoration: none;
          transition: color 0.3s;
        }
        .about-team-card-name a:hover {
          color: var(--tj-color-theme-primary);
        }
        .about-team-card-role {
          font-size: 14px;
          color: var(--tj-color-text-body);
          margin: 0;
          line-height: 1.5;
        }
        .about-team-card-bio {
          font-size: 13px;
          color: var(--tj-color-text-body);
          margin: 12px 0 0;
          line-height: 1.6;
          text-align: left;
          opacity: 0.85;
        }
      `}</style>
      <div className="container">
        <div className="row">
          <div className="col-12">
            <div className="sec-heading">
              <span className="sub-title tj-fade-anim">[ Meet Our Team ]</span>
              <div className="sec-heading-inner">
                <h2 className="sec-title tj-split-text-1">The Builders Behind Every WebCodeZen Shipment</h2>
                <div className="tj-fade-anim" data-delay="0.1">
                  <p className="desc">Senior engineers, AI builders, and digital strategists working as a global team — focused on shipping AI-native systems that deliver real outcomes.</p>
                </div>
                <div className="tj-fade-anim" data-delay="0.3">
                  {/* <Link className="tj-primary-btn d-none d-lg-inline-flex" href="/contact-us">
                    <span className="btn-text"><span>More Member</span></span>
                    <span className="btn-icon"><i className="tji-arrow-right-2"></i></span>
                  </Link> */}
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="row rg-30" ref={gridRef}>
          {teamMembers.map((member, index) => (
            <div key={index} className="col-lg-3 col-sm-6 d-flex">
              <div className="about-team-card tj-fade-anim w-100" data-delay={`${0.2 + index * 0.1}`}>
                <div className="about-team-card-img">
                  <img src={member.img} alt={member.name} />
                </div>
                <div className="about-team-card-content">
                  <h4 className="about-team-card-name">
                    {member.linkedin ? (
                      <a href={member.linkedin} target="_blank" rel="noopener noreferrer">{member.name}</a>
                    ) : (
                      <span>{member.name}</span>
                    )}
                  </h4>
                  <p className="about-team-card-role">{member.role}</p>
                  {member.bio && <p className="about-team-card-bio">{member.bio}</p>}
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="d-lg-none text-center mt-40">
          <Link className="tj-primary-btn" href="/contact-us">
            <span className="btn-text"><span>More Member</span></span>
            <span className="btn-icon"><i className="tji-arrow-right-2"></i></span>
          </Link>
        </div>
      </div>
    </section>
  );
}
