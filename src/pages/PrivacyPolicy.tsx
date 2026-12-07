import Layout from "@/components/Layout";
import DivisionSEO from "@/components/DivisionSEO";
import { COMPANY } from "@/config/company";

const LAST_UPDATED = "8 December 2026";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="font-display text-xl font-semibold text-foreground mb-3">{title}</h2>
      <div className="space-y-3 text-sm md:text-base text-muted-foreground leading-relaxed">{children}</div>
    </section>
  );
}

export default function PrivacyPolicy() {
  return (
    <Layout>
      <DivisionSEO />
      <div className="container mx-auto px-4 md:px-8 py-16 max-w-4xl">
        <p className="text-[11px] font-bold uppercase tracking-widest text-primary mb-3">Legal</p>
        <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground">Privacy Policy</h1>
        <p className="mt-3 text-sm text-muted-foreground">Last updated: {LAST_UPDATED}</p>

        <Section title="Who we are">
          <p>
            This website is operated by {COMPANY.fullName} ("WITEC", "WITEC Global", "we", "us"),
            a company founded in {COMPANY.foundedYear} with its head office in Nagpur, Maharashtra,
            India and operations in the UAE. This policy explains what personal information we
            collect through witecglobal.com, how we use it, and the choices you have.
          </p>
        </Section>

        <Section title="Information we collect">
          <p>We collect only the information you choose to give us:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              <strong className="text-foreground">Contact enquiries.</strong> When you submit the
              contact form, we receive your name, email address, phone number, company name and
              message. The form is delivered to our company inbox by email.
            </li>
            <li>
              <strong className="text-foreground">Job applications.</strong> When you apply through
              the careers form, we receive the details you enter and the resume/CV file you upload
              (PDF, up to 5 MB). Applications are delivered to our company inbox by email.
            </li>
            <li>
              <strong className="text-foreground">Direct communication.</strong> If you email,
              call or message us (including through the WhatsApp button), we receive the contact
              details and content you share.
            </li>
            <li>
              <strong className="text-foreground">On-site chat.</strong> If you use the chat
              assistant on this website, the messages you type are sent to our chat service
              provider so it can generate a reply. Please do not share sensitive personal
              information in chat.
            </li>
            <li>
              <strong className="text-foreground">Browser preferences.</strong> The website stores
              your division, language and theme choices in your own browser (local storage) so the
              site displays the way you selected. These preferences stay on your device and are not
              sent to us.
            </li>
          </ul>
          <p>
            This website does not use advertising trackers or third-party analytics cookies.
          </p>
        </Section>

        <Section title="How we use your information">
          <ul className="list-disc pl-6 space-y-2">
            <li>To respond to your enquiries and provide quotations for our services.</li>
            <li>To deliver, manage and invoice projects you engage us for.</li>
            <li>To review job applications and contact candidates about opportunities.</li>
            <li>To keep business records we are required to maintain.</li>
          </ul>
          <p>We do not sell or rent your personal information to anyone.</p>
        </Section>

        <Section title="Sharing">
          <p>
            We share information only where needed to operate: with the service providers that host
            this website, deliver our forms and email, and run the on-site chat — and where we are
            legally required to do so. Project information you share with us is treated as
            confidential, and we work under client NDAs as standard practice.
          </p>
        </Section>

        <Section title="Retention">
          <p>
            We keep enquiry and application information only for as long as it is needed for the
            purpose it was given, or as required for business and legal record-keeping. You may ask
            us to delete your information at any time — see "Your rights" below.
          </p>
        </Section>

        <Section title="Security">
          <p>
            We apply reasonable technical and organisational measures to protect the information we
            hold. No method of transmission or storage is completely secure, so we cannot guarantee
            absolute security, but we limit access to the information to the people who need it to
            respond to you or deliver your project.
          </p>
        </Section>

        <Section title="Your rights">
          <p>
            You may ask us to show you the personal information we hold about you, correct it, or
            delete it, and you may object to us using it. We handle personal data in line with
            applicable data-protection law, including India's Digital Personal Data Protection Act,
            2023 and, where applicable, the UAE Personal Data Protection Law and the EU General
            Data Protection Regulation (GDPR). To make a request, write to{" "}
            <a href="mailto:info@witecglobal.com" className="text-primary hover:underline">
              info@witecglobal.com
            </a>{" "}
            and we will act on it within a reasonable time.
          </p>
        </Section>

        <Section title="Third-party links">
          <p>
            This website links to third-party services (for example WhatsApp). Their handling of
            your information is governed by their own privacy policies, not this one.
          </p>
        </Section>

        <Section title="Changes to this policy">
          <p>
            We may update this policy when our practices or legal requirements change. The current
            version will always be published on this page with its "last updated" date.
          </p>
        </Section>

        <Section title="Contact us">
          <p>
            {COMPANY.fullName}
            <br />
            Sadar, Nagpur, Maharashtra, India (HQ) · UAE
            <br />
            Email:{" "}
            <a href="mailto:info@witecglobal.com" className="text-primary hover:underline">
              info@witecglobal.com
            </a>{" "}
            ·{" "}
            <a href="mailto:taha@witecglobal.com" className="text-primary hover:underline">
              taha@witecglobal.com
            </a>
            <br />
            Phone:{" "}
            <a href={COMPANY.phoneHref} className="text-primary hover:underline">
              {COMPANY.phone}
            </a>
          </p>
        </Section>
      </div>
    </Layout>
  );
}
