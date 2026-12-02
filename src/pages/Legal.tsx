import { useState, useEffect, type ReactNode } from "react";
import { SEO } from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useSearchParams } from "react-router-dom";
import { useScrollToTop } from "@/hooks/use-scroll-to-top";

const privacySectionId = (title: string) =>
  `privacy-${title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")}`;

const privacyHeadings = [
  "Thank You for Visiting Supporticon",
  "1. Definitions",
  "2. Scope of This Privacy Notice",
  "3. Personal Data Collection, Processing, Storage and Protection",
  "4. Storage of Personal Data",
  "5. Use and Processing of Personal Data",
  "6. Cookies and Similar Tracking Technologies",
  "7. Third-Party Services",
  "8. Personal Data Retention and Deletion",
  "9. Data Security and Access Control",
  "10. Your Privacy Rights and Choices",
  "11. Your Privacy Choices",
  "12. Supplemental Privacy Notice for Users in the EEA",
  "13. Updates to This Privacy Notice",
  "14. Contact Us",
];

const cookieHeadings = [
  "1. Introduction",
  "2. What Are Cookies?",
  "3. Why Do We Use Cookies?",
  "4. Types of Cookies We Use",
  "5. Third-Party Cookies",
  "6. How to Manage Cookies",
  "7. Cookie Consent",
  "8. Data Protection and Privacy",
  "9. Changes to This Cookie Policy",
  "10. Contact Us",
];

const PrivacySection = ({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) => (
  <section
    id={privacySectionId(title)}
    className="scroll-mt-8 grid gap-4 border-t border-border py-7 md:grid-cols-[220px_minmax(0,1fr)] md:gap-10"
  >
    <h2 className="text-xl font-semibold leading-snug text-primary md:sticky md:top-8 md:self-start">
      {title}
    </h2>
    <div className="space-y-4 text-black leading-relaxed">
      {children}
    </div>
  </section>
);

const PrivacyWebsiteNotice = () => (
  <div className="divide-y divide-border">
    <PrivacySection title="Thank You for Visiting Supporticon">
      <p>At Supporticon, we value your privacy and are committed to protecting your personal information. We follow appropriate privacy and security practices to ensure that personal information is collected, processed, stored and used responsibly.</p>
      <p>This Privacy Notice explains how Supporticon collects, uses, stores, processes and protects your personal information when you visit our website or interact with our website-related services.</p>
      <p>Our purpose is to provide transparency about the personal information we collect, the reasons for collecting it, how we use it and the measures we take to protect it.</p>
      <p>Supporticon provides business-oriented software solutions, including HelpDude, to help organizations manage and improve their customer support operations.</p>
      <p>Access to personal information within Supporticon is restricted to authorized employees who require such information to perform their assigned responsibilities.</p>
    </PrivacySection>

    <PrivacySection title="1. Definitions">
      <p><strong>Customer</strong> means any organization or business that has purchased, subscribed to or otherwise uses Supporticon&apos;s products and services.</p>
      <p><strong>Personal Data</strong> means any information relating to an identified or identifiable natural person.</p>
      <p><strong>Products</strong> means the software products and services provided by Supporticon, including HelpDude and related features.</p>
      <p><strong>We, Us, Our or Supporticon</strong> refers to Supporticon and its website-related services.</p>
      <p><strong>Website or Websites</strong> means Supporticon&apos;s official website, https://supporticon.com, and other web pages or online services operated by Supporticon.</p>
      <p><strong>You or Your</strong> refers to individuals visiting or interacting with Supporticon through its website.</p>
    </PrivacySection>

    <PrivacySection title="2. Scope of This Privacy Notice">
      <p>This Privacy Notice applies to individuals whose personal information is collected, processed or stored by Supporticon through its website and related website activities.</p>
      <h3 className="font-semibold text-slate-900">2.1 Website Visitors</h3>
      <p>It applies to individuals who visit or interact with our website, browse pages or use website features.</p>
      <h3 className="font-semibold text-slate-900">2.2 Enquiry and Contact Forms</h3>
      <p>It applies to individuals who submit contact forms, enquiries, feedback or other requests through our website.</p>
      <h3 className="font-semibold text-slate-900">2.3 Product Demonstration and Trial Requests</h3>
      <p>It applies to individuals who request demonstrations, express interest in HelpDude or request trial access.</p>
      <h3 className="font-semibold text-slate-900">2.4 Website Communications</h3>
      <p>It covers personal information processed when we communicate regarding enquiries, demonstrations, product information and business interactions.</p>
      <h3 className="font-semibold text-slate-900">2.5 Cookies and Similar Technologies</h3>
      <p>This notice explains our use of cookies and similar technologies for website functionality, preferences, performance and marketing measurement where applicable.</p>
      <p>Information processed through the HelpDude product is covered separately by the HelpDude Product Privacy Notice.</p>
    </PrivacySection>

    <PrivacySection title="3. Personal Data Collection, Processing, Storage and Protection">
      <h3 className="font-semibold text-slate-900">3.1 Personal Data We Collect</h3>
      <p>Supporticon may collect name, email address, company name, phone number, enquiry or message details and voluntarily provided business requirements.</p>
      <p>Depending on enabled features, we may also collect IP address, browser and device information, approximate location, pages visited, visit times, referral sources and diagnostic information.</p>
      <h3 className="font-semibold text-slate-900">3.2 Purpose of Collecting Personal Data</h3>
      <p>We use personal data for visitor identification, enquiry management, demonstration requests, business communication, service information, website improvement, security and applicable marketing activities.</p>
      <h3 className="font-semibold text-slate-900">3.3 Information Submitted Through Website Forms</h3>
      <p>Submitted information may be used to review requests, contact you, arrange demonstrations or business discussions, respond to product questions and maintain records of enquiries.</p>
      <p>Please avoid submitting sensitive personal information through general website forms unless specifically requested.</p>
      <h3 className="font-semibold text-slate-900">3.4 Information Collected Automatically</h3>
      <p>Technical information collected through server logs, cookies and similar technologies may be used to maintain availability and performance, identify errors, monitor usage, protect against misuse and understand navigation.</p>
    </PrivacySection>

    <PrivacySection title="4. Storage of Personal Data">
      <p>Supporticon stores personal information securely in storage systems used to operate and manage our website and related business activities. Appropriate safeguards are implemented to protect information from unauthorized access, alteration or loss.</p>
    </PrivacySection>

    <PrivacySection title="5. Use and Processing of Personal Data">
      <p>We process personal data only for legitimate purposes for which it was collected or purposes permitted by applicable law. Our practices include purpose restriction, data minimization, limited access and appropriate data protection measures.</p>
      <p>We do not intentionally use personal data for unrelated purposes.</p>
    </PrivacySection>

    <PrivacySection title="6. Cookies and Similar Tracking Technologies">
      <p>We use cookies and similar technologies for essential website functionality, remembering preferences, analyzing performance and traffic, and measuring marketing campaign effectiveness where applicable.</p>
      <p>Strictly necessary cookies may be used where legally permitted. Non-essential analytics and marketing cookies are activated only after the required consent.</p>
      <p>You can manage cookie preferences through the cookie consent banner or preference settings available on our website. Please refer to our Cookie Policy for category and retention details.</p>
    </PrivacySection>

    <PrivacySection title="7. Third-Party Services">
      <p>Supporticon may use providers for hosting, analytics, security, form processing, email communications and marketing measurement. These providers may process personal information on our behalf under contractual and data protection requirements.</p>
      <p>Third-party websites and services operate independently and have their own privacy practices. We encourage you to review their privacy notices.</p>
    </PrivacySection>

    <PrivacySection title="8. Personal Data Retention and Deletion">
      <p>We retain personal data only for as long as necessary to fulfil the purposes for which it was collected and in accordance with business, operational and legal requirements.</p>
      <p>Under our current data retention policy, customer personal data is retained for six months after which it is scheduled for deletion. Data may be retained longer when required by law or another lawful ground.</p>
    </PrivacySection>

    <PrivacySection title="9. Data Security and Access Control">
      <p>We implement technical and organizational measures including encryption of stored personal information, access restrictions, logging and controls to protect confidentiality and integrity throughout processing and storage.</p>
    </PrivacySection>

    <PrivacySection title="10. Your Privacy Rights and Choices">
      <p>Depending on your location and applicable law, you may have rights to access, correct or delete personal data; restrict or object to processing; request data portability; and withdraw consent.</p>
      <p>To exercise a right, contact <a className="font-medium text-primary underline" href="mailto:founder@supporticon.com">founder@supporticon.com</a>. We may verify your identity and will respond within required timeframes. Certain rights may be subject to legal limitations or exceptions.</p>
    </PrivacySection>

    <PrivacySection title="11. Your Privacy Choices">
      <p>You may choose whether to provide optional information, manage communication preferences, manage cookie preferences and opt in or out of optional marketing communications where offered.</p>
    </PrivacySection>

    <PrivacySection title="12. Supplemental Privacy Notice for Users in the EEA">
      <p>This supplemental notice applies to individuals located in the European Economic Area and supplements our main Privacy Notice.</p>
      <h3 className="font-semibold text-slate-900">12.1 Legal Basis and Purpose for Processing</h3>
      <p>We process Personal Data under applicable legal bases such as performance of a contract, legitimate interests, consent and legal obligations.</p>
      <p>Legitimate interests may include website security, preventing misuse, monitoring performance, managing business relationships and maintaining operational records.</p>
      <h3 className="font-semibold text-slate-900">12.2 Your Privacy Rights in the EEA</h3>
      <p>You may have rights under GDPR, including the rights described in Section 10 of this Notice.</p>
      <h3 className="font-semibold text-slate-900">12.3 Contact Us</h3>
      <p>Questions about EEA data processing may be sent to <a className="font-medium text-primary underline" href="mailto:founder@supporticon.com">founder@supporticon.com</a>.</p>
    </PrivacySection>

    <PrivacySection title="13. Updates to This Privacy Notice">
      <p>We may update this Privacy Notice to reflect changes in our website, business operations or applicable requirements. The Last Updated date will be revised when changes are made.</p>
      <p>Your continued use of our website after an update means the revised Notice applies to your subsequent use.</p>
    </PrivacySection>

    <PrivacySection title="14. Contact Us">
      <p><strong>Company:</strong> Supporticon</p>
      <p><strong>Email:</strong> <a className="font-medium text-primary underline" href="mailto:founder@supporticon.com">founder@supporticon.com</a></p>
      <p><strong>Website:</strong> <a className="font-medium text-primary underline" href="https://supporticon.com" target="_blank" rel="noopener noreferrer">https://supporticon.com</a></p>
    </PrivacySection>
  </div>
);

const Legal = () => {
  const [searchParams] = useSearchParams();
  const [activeSection, setActiveSection] = useState<"terms" | "privacy" | "cookies">(
    "terms",
  );

  useEffect(() => {
    const section = searchParams.get("section");
    if (section === "terms" || section === "privacy" || section === "cookies") {
      setActiveSection(section);
    }
  }, [searchParams]);

  // Scroll to top when section changes
  useScrollToTop([activeSection]);

  const sections = [
    {
      id: "terms",
      title: "Terms of Service (Data & Privacy)",
      content: (
        <div className="space-y-8">
          <div>
            <h2 className="text-2xl font-semibold mb-4">Introduction</h2>
            <p className="text-muted-foreground leading-relaxed">
              These Terms of Service describe how Supporticon handles end user
              data when you use our applications and integrations. They are
              intentionally focused on data: what we collect, where it is
              stored, how it is protected, and when it is deleted. By installing
              or using our app, you agree to these data and privacy terms.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold mb-4">
              Types of Data We Process
            </h2>
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-foreground mb-2">
                  Data Collection
                </h4>
                <p className="text-muted-foreground">
                  We collect and process only the data needed to operate our app
                  and provide AI assisted customer support features. This may
                  include:
                </p>
                <ul className="list-disc pl-5 text-muted-foreground mt-2 space-y-1">
                  <li>Name and email address of your users or agents.</li>
                  <li>
                    Helpdesk domain or subdomain (for example, your Freshdesk
                    domain) and configuration details required for integration.
                  </li>
                  <li>
                    Support related content and metadata (such as tickets,
                    messages, knowledge base content, and similar material)
                    needed to power AI responses.
                  </li>
                  <li>
                    Basic usage and diagnostic information (such as logs and
                    performance metrics) to keep the service reliable and
                    secure.
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-2">
                  Purpose of Use
                </h4>
                <p className="text-muted-foreground">
                  We use this data only to operate, maintain, and improve our
                  app for your company, such as generating AI assisted responses
                  based solely on your company&apos;s data, surfacing relevant
                  content from your own systems, and securing the service. We do
                  not sell or rent end user data, we do not use your data to
                  train models that serve other companies, and we do not use it
                  for unrelated advertising or marketing.
                </p>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-semibold mb-4">
              Data Storage, Location & Security
            </h2>
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-foreground mb-2">
                  Where Data Is Stored
                </h4>
                <p className="text-muted-foreground">
                  All end user data processed by our app, including data in
                  DynamoDB and our vector database, is stored only in Amazon Web
                  Services (AWS) data centers located in India. We do not store
                  end user data in any other country.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-2">
                  Encryption at Rest
                </h4>
                <p className="text-muted-foreground">
                  All end user data stored in AWS services (including DynamoDB
                  and our vector database) is encrypted at rest using AWS
                  managed encryption with AES-256 or equivalent industry
                  standard algorithms.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-2">
                  Encryption in Transit
                </h4>
                <p className="text-muted-foreground">
                  All data transmitted between your systems and our services is
                  encrypted in transit using HTTPS (TLS). We do not permit
                  unencrypted connections for production use.
                </p>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-semibold mb-4">
              Data Sharing & Transfers
            </h2>
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-foreground mb-2">
                  Third party Sharing
                </h4>
                <p className="text-muted-foreground">
                  We do not share end user data with any third party entities
                  for their own purposes. End user data is used only within our
                  AWS environment to operate the app and is not sold, rented, or
                  disclosed to external parties, except where we are legally
                  required to do so.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-2">
                  EEA Data Transfers
                </h4>
                <p className="text-muted-foreground">
                  We do not transfer end user data of residents of the European
                  Economic Area (EEA) outside the EEA. Our app is designed so
                  that all stored end user data remains within AWS India.
                </p>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-semibold mb-4">
              Data Retention & Deletion
            </h2>
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-foreground mb-2">
                  Retention
                </h4>
                <p className="text-muted-foreground">
                  We keep end user data only for as long as it is needed to
                  provide the app and fulfill the purposes described above, or
                  as required by applicable law.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-2">
                  Uninstall & Account Closure
                </h4>
                <p className="text-muted-foreground">
                  When you uninstall the app or request closure of your account,
                  we delete or irreversibly anonymize associated end user data
                  within 30 days, unless we are required by law to retain it for
                  a longer period.
                </p>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-semibold mb-4">
              Your Responsibilities
            </h2>
            <ul className="list-disc pl-5 text-muted-foreground space-y-2 leading-relaxed">
              <li>
                Provide accurate integration details (such as helpdesk domain
                and API credentials) and keep them up to date.
              </li>
              <li>
                Maintain the security of your accounts, credentials, and access
                tokens that connect your systems to our app.
              </li>
              <li>
                Ensure you have appropriate rights and consents to send end user
                data to our app for processing.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-semibold mb-4">
              Limitation of Liability
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              To the maximum extent permitted by law, Supporticon is not liable
              for any indirect, incidental, special, or consequential damages
              arising from the use of our services or from data processing
              activities carried out in accordance with these Terms.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold mb-4">
              Changes to These Terms
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              We may update these Terms from time to time to reflect changes in
              our services or legal requirements. When we make material changes,
              we will notify you via in app notice or email, and your continued
              use of the app after the effective date constitutes acceptance of
              the updated Terms.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold mb-4">
              Governing Law & Contact
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              These Terms are governed by the laws of India, and any disputes
              will be subject to the exclusive jurisdiction of the courts in
              India. If you have questions about these Terms or our data
              handling practices, contact{" "}
              <a
                className="text-primary underline"
                href="mailto:founder@supporticon.com"
              >
                founder@supporticon.com
              </a>
              .
            </p>
          </div>
        </div>
      ),
    },
    {
      id: "cookies",
      title: "Cookie Policy",
      content: (
        <div className="divide-y divide-border">
          <PrivacySection title="1. Introduction">
            <p>This Cookie Policy explains how Supporticon uses cookies and similar tracking technologies when you visit our website.</p>
            <p>Cookies help us improve website functionality, understand how visitors interact with our website, remember preferences and provide a better browsing experience.</p>
            <p>This policy explains what cookies are, why we use them, the types of cookies we may use and how you can manage your cookie preferences.</p>
            <p>This Cookie Policy should be read together with our <a className="font-medium text-primary underline" href="/legal?section=privacy">Privacy Policy</a>.</p>
          </PrivacySection>

          <PrivacySection title="2. What Are Cookies?">
            <p>Cookies are small text files stored on your device when you visit a website. They help websites recognize your device and provide essential website features.</p>
            <p>Session cookies expire when you close your browser. Persistent cookies remain on your device for a specified period or until you delete them.</p>
            <p>Websites may also use pixels, tags, scripts and local storage. This Cookie Policy applies to similar technologies where used.</p>
          </PrivacySection>

          <PrivacySection title="3. Why Do We Use Cookies?">
            <p><strong className="text-slate-900">Essential Website Functionality:</strong> To ensure the website operates properly and provide essential features.</p>
            <p><strong className="text-slate-900">User Preferences:</strong> To remember settings such as language and display choices.</p>
            <p><strong className="text-slate-900">Website Performance:</strong> To understand performance and identify technical issues.</p>
            <p><strong className="text-slate-900">Analytics:</strong> To understand visitor interactions and improve our services.</p>
            <p><strong className="text-slate-900">Marketing and Communication:</strong> To measure marketing effectiveness and provide relevant communications where applicable and permitted.</p>
          </PrivacySection>

          <PrivacySection title="4. Types of Cookies We Use">
            <p><strong className="text-slate-900">4.1 Strictly Necessary Cookies</strong> — Essential for security, navigation, access to areas of the website and remembering cookie consent choices.</p>
            <p><strong className="text-slate-900">4.2 Functional Cookies</strong> — Remember choices such as language and customized settings.</p>
            <p><strong className="text-slate-900">4.3 Analytics and Performance Cookies</strong> — Help us understand page visits, visit duration and website errors so we can improve usability and performance.</p>
            <p><strong className="text-slate-900">4.4 Advertising and Marketing Cookies</strong> — Used only where applicable and with the required consent to measure campaigns and provide relevant advertisements.</p>
            <p><strong className="text-slate-900">4.5 Cookie Details and Duration</strong> — The cookies in use may change with website features and third-party services. Details of providers, purposes, categories and durations will be updated as changes occur.</p>
          </PrivacySection>

          <PrivacySection title="5. Third-Party Cookies">
            <p>Some cookies may be placed by third-party analytics providers, marketing platforms and technology partners. Their use is governed by their own privacy and cookie policies.</p>
            <p>Third parties may collect browser details, device identifiers, page visits and interactions with website content. Supporticon does not control their independent practices but applies applicable consent requirements.</p>
          </PrivacySection>

          <PrivacySection title="6. How to Manage Cookies">
            <p>You can manage preferences through our cookie consent banner or preference settings, or through your browser settings.</p>
            <p>You may accept all cookies, reject non-essential cookies while allowing necessary cookies, customize individual categories or withdraw consent.</p>
            <p>Disabling certain cookies may affect website functionality. Deleting browser cookies may remove saved preferences and cause the banner to appear again.</p>
          </PrivacySection>

          <PrivacySection title="7. Cookie Consent">
            <p>When you first visit our website, you may see a cookie banner allowing you to accept or reject non-essential cookies or customize your preferences.</p>
            <p>Strictly necessary cookies may be used without consent where legally permitted. Analytics and marketing cookies are activated only after the required consent.</p>
            <p>You can change or withdraw consent through the available cookie preference settings. Withdrawal does not affect processing carried out before withdrawal.</p>
          </PrivacySection>

          <PrivacySection title="8. Data Protection and Privacy">
            <p>Cookie information may include online identifiers, device information and browsing activity. Where personal data is collected, we process it under applicable data protection laws.</p>
            <p>For details, please read our <a className="font-medium text-primary underline" href="/legal?section=privacy">Privacy Policy</a>. Cookie-related information is retained only for the applicable purpose and provider-required period.</p>
          </PrivacySection>

          <PrivacySection title="9. Changes to This Cookie Policy">
            <p>We may update this Cookie Policy to reflect changes in cookie usage, website technology or legal requirements. Updates will be published on this page with the revised Last Updated date.</p>
          </PrivacySection>

          <PrivacySection title="10. Contact Us">
            <p><strong>Company:</strong> Supporticon</p>
            <p><strong>Email:</strong> <a className="font-medium text-primary underline" href="mailto:founder@supporticon.com">founder@supporticon.com</a></p>
            <p><strong>Website:</strong> <a className="font-medium text-primary underline" href="https://supporticon.com" target="_blank" rel="noopener noreferrer">https://supporticon.com</a></p>
          </PrivacySection>
        </div>
      ),
    },
    {
      id: "privacy",
      title: "Privacy Policy",
      content: (
        <>
          <PrivacyWebsiteNotice />
          {false && (
        <div className="space-y-8">
          <div>
            <h2 className="text-2xl font-semibold mb-4">Who We Are</h2>
            <p className="text-muted-foreground leading-relaxed">
              This Privacy Policy explains how Supporticon collects, uses,
              stores, and protects end user data when you use our applications
              and integrations. It is focused specifically on data handling and
              security. By installing or using our app, you agree to the
              practices described here.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold mb-4">
              Information We Collect
            </h2>
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-foreground mb-2">
                  Personal Information
                </h4>
                <ul className="list-disc pl-5 text-muted-foreground">
                  <li>Name and email address of your users or agents.</li>
                  <li>
                    Account identifiers related to your helpdesk or support
                    platform (such as your Freshdesk domain or similar
                    identifiers).
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="font-semibold text-foreground mb-2">
                  Support Content & Metadata
                </h4>
                <p className="text-muted-foreground">
                  To provide AI assisted responses and recommendations, we
                  process support related content that you choose to connect to
                  our app. This may include tickets, conversations, knowledge
                  base resources, and similar support data, along with metadata
                  such as timestamps and tags.
                </p>
              </div>

              <div>
                <h4 className="font-semibold text-foreground mb-2">
                  Usage Data
                </h4>
                <ul className="list-disc pl-5 text-muted-foreground">
                  <li>
                    Technical information such as IP address, browser type,
                    device type, and basic diagnostic logs.
                  </li>
                  <li>
                    Interaction data such as which features you use and basic
                    performance metrics, used to keep the service reliable and
                    secure.
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="font-semibold text-foreground mb-2">Cookies</h4>
                <p className="text-muted-foreground">
                  We may use cookies or similar technologies to maintain
                  sessions, secure access, and understand basic usage. These do
                  not give us access to your other systems or unrelated personal
                  data.
                </p>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-semibold mb-4">
              How We Use Your Information
            </h2>
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-foreground mb-2">
                  Service Delivery
                </h4>
                <p className="text-muted-foreground">
                  We operate and maintain our app, including generating AI
                  assisted replies and suggestions based on the support content
                  and configuration you connect to our service.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-2">
                  Account Management
                </h4>
                <p className="text-muted-foreground">
                  We use your contact and account information to manage your
                  workspace or integration, authenticate access, and respond to
                  support requests.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-2">
                  Service Improvement
                </h4>
                <p className="text-muted-foreground">
                  We analyze aggregated usage and diagnostic data to improve
                  performance, stability, and user experience, and to prevent
                  abuse.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-2">
                  Communication
                </h4>
                <p className="text-muted-foreground">
                  We may send you service related emails (such as important
                  updates or security notices). Where required, we will obtain
                  your consent for any optional communications, and you can opt
                  out at any time.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-2">
                  Legal Compliance
                </h4>
                <p className="text-muted-foreground">
                  We may process and retain certain information as necessary to
                  comply with applicable laws, enforce our terms, and protect
                  our rights and the rights of others.
                </p>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-semibold mb-4">
              Data Storage and Security
            </h2>
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-foreground mb-2">
                  Data Storage Locations
                </h4>
                <p className="text-muted-foreground">
                  All end user data we store is hosted only in Amazon Web
                  Services (AWS) data centers located in India. We do not store
                  end user data in any other geographic region.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-2">
                  Data Security Measures
                </h4>
                <p className="text-muted-foreground">
                  All end user data stored in AWS services (including DynamoDB
                  and our vector database) is encrypted at rest using AWS
                  managed encryption (AES-256 or equivalent), and all data in
                  transit between your systems and our services is encrypted
                  using HTTPS (TLS). We apply access controls and logging to
                  reduce the risk of unauthorized access.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-2">
                  Data Retention
                </h4>
                <p className="text-muted-foreground">
                  We retain end user data only for as long as necessary to
                  provide the app and for other legitimate purposes (such as
                  complying with legal obligations). When you uninstall the app
                  or request closure of your account, we delete or irreversibly
                  anonymize associated end user data within 30 days, unless a
                  longer retention period is required by law.
                </p>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-semibold mb-4">
              Data Sharing and Disclosure
            </h2>
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-foreground mb-2">
                  Third party Sharing
                </h4>
                <p className="text-muted-foreground">
                  We do not share end user data with third parties for their own
                  independent purposes, and we do not sell or rent end user
                  data. End user data is used only within our AWS environment to
                  operate and secure the app, except where disclosure is
                  strictly required by applicable law or legal process.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-2">
                  Legal Obligations and Enforcement
                </h4>
                <p className="text-muted-foreground">
                  We may disclose information if required to do so by law,
                  regulation, or valid legal request, or if we reasonably
                  believe disclosure is necessary to protect our rights, users,
                  or the public.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-2">
                  Business Transfers
                </h4>
                <p className="text-muted-foreground">
                  If we are involved in a merger, acquisition, or other
                  corporate transaction, your data may be transferred as part of
                  that transaction. We will continue to protect your data and
                  will notify you of any material changes to how it is handled.
                </p>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-semibold mb-4">
              User Rights and Control
            </h2>
            <ul className="list-disc pl-5 text-muted-foreground space-y-2 leading-relaxed">
              <li>
                Access and correction of your account information (such as
                domain, email address, and configuration details) by contacting
                us.
              </li>
              <li>
                Request deletion or anonymization of end user data, subject to
                our legal obligations and technical feasibility.
              </li>
              <li>
                Uninstall the app at any time, after which associated end user
                data will be deleted or anonymized within 30 days (unless law
                requires otherwise).
              </li>
            </ul>
            <p className="mt-4">
              To exercise these rights or ask questions about your data, contact
              us at{" "}
              <a
                href="mailto:founder@supporticon.com"
                className="text-primary underline"
              >
                founder@supporticon.com
              </a>
              .
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold mb-4">
              International Data Transfers
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Our app is designed so that all stored end user data remains in
              AWS data centers located in India. We do not transfer stored end
              user data of European Economic Area (EEA) residents outside the
              EEA.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold mb-4">
              Changes to This Privacy Policy
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              We may revise this policy and will notify you of material changes
              via email or in app notices.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold mb-4">Contact Information</h2>
            <p className="text-muted-foreground leading-relaxed">
              For questions or requests, contact{" "}
              <a
                href="mailto:founder@supporticon.com"
                className="text-primary underline"
              >
                founder@supporticon.com
              </a>
              .
            </p>
            <p className="mt-4 text-sm text-muted-foreground">
              Limitation of Liability: To the fullest extent permitted by law,
              Supporticon is not liable for direct, indirect, incidental,
              special, or consequential damages arising from the use of our
              services.
            </p>
          </div>
        </div>
          )}
        </>
      ),
    },
  ];

  const currentSection = sections.find(
    (section) => section.id === activeSection,
  );

  return (
    <main>
      <SEO
        title="Legal, Supporticon"
        description="Terms & Conditions and Privacy Policy for Supporticon services."
        canonicalPath="/legal"
      />

      <section className="container mx-auto px-4 py-12 md:py-16">
        <div className="mb-8">
          <h1 className="font-display text-4xl font-bold">Legal Information</h1>
          <p className="mt-4 max-w-3xl text-muted-foreground">
            Important legal documents outlining our terms of service and privacy
            practices.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left Sidebar */}
          <div className="lg:w-80 flex-shrink-0">
            <div className="sticky top-8">
              <div className="bg-card border rounded-lg p-6">
                <h2 className="text-lg font-semibold mb-4">Legal Documents</h2>
                <div className="space-y-2">
                  {sections.map((section) => (
                    <div key={section.id}>
                      <Button
                        variant={
                          activeSection === section.id ? "default" : "ghost"
                        }
                        className={`w-full justify-start text-left h-auto py-3 px-4 ${
                          activeSection === section.id
                            ? "bg-primary text-primary-foreground"
                            : "hover:bg-muted"
                        }`}
                        onClick={() =>
                          setActiveSection(
                            section.id as "terms" | "privacy" | "cookies",
                          )
                        }
                      >
                        <div className="font-medium">{section.title}</div>
                      </Button>

                      {section.id === "privacy" && activeSection === "privacy" && (
                        <nav
                          aria-label="Privacy notice headings"
                          className="mt-2 ml-3 border-l border-border pl-3"
                        >
                          {privacyHeadings.map((heading) => (
                            <button
                              key={heading}
                              type="button"
                              className="block w-full py-1.5 text-left text-sm text-muted-foreground transition-colors hover:text-primary"
                              onClick={() =>
                                document
                                  .getElementById(privacySectionId(heading))
                                  ?.scrollIntoView({
                                    behavior: "smooth",
                                    block: "start",
                                  })
                              }
                            >
                              {heading}
                            </button>
                          ))}
                        </nav>
                      )}
                      {section.id === "cookies" && activeSection === "cookies" && (
                        <nav
                          aria-label="Cookie policy headings"
                          className="mt-2 ml-3 border-l border-border pl-3"
                        >
                          {cookieHeadings.map((heading) => (
                            <button
                              key={heading}
                              type="button"
                              className="block w-full py-1.5 text-left text-sm text-muted-foreground transition-colors hover:text-primary"
                              onClick={() =>
                                document
                                  .getElementById(privacySectionId(heading))
                                  ?.scrollIntoView({
                                    behavior: "smooth",
                                    block: "start",
                                  })
                              }
                            >
                              {heading}
                            </button>
                          ))}
                        </nav>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Content */}
          <div className="flex-1">
            <div className="bg-card border rounded-lg p-8">
              <div className="mb-6">
                <h2 className="text-3xl font-bold">{currentSection?.title}</h2>
                <Separator className="mt-4" />
              </div>
              <div className="prose prose-gray max-w-none">
                {currentSection?.content}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Legal;
