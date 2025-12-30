import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Card, CardContent } from "@/components/ui/card";

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4">Privacy Policy</h1>
            <p className="text-muted-foreground">Last Updated: December 2024</p>
          </div>

          <Card>
            <CardContent className="prose prose-invert max-w-none p-8 space-y-8">
              <section>
                <h2 className="text-2xl font-semibold mb-4">1. Introduction</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Asia Grace Limited ("Company," "we," "us," or "our"), a company incorporated in Hong Kong (Company Registration No. [Registration Number]), is committed to protecting your privacy and ensuring the security of your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website, use our services, or interact with our AI-powered enterprise platform.
                </p>
                <p className="text-muted-foreground leading-relaxed mt-4">
                  This policy applies to all users of our services, including clients, prospective clients, website visitors, and any other individuals whose personal data we process. By accessing or using our services, you acknowledge that you have read, understood, and agree to be bound by this Privacy Policy.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">2. Information We Collect</h2>
                
                <h3 className="text-xl font-medium mt-6 mb-3">2.1 Personal Information</h3>
                <p className="text-muted-foreground leading-relaxed">We may collect the following categories of personal information:</p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2 mt-3">
                  <li><strong>Identity Data:</strong> Full name, title, date of birth, gender, nationality, and government-issued identification numbers where required by law</li>
                  <li><strong>Contact Data:</strong> Email address, telephone numbers, postal address, and business address</li>
                  <li><strong>Professional Data:</strong> Job title, employer name, industry sector, professional qualifications, and business registration details</li>
                  <li><strong>Financial Data:</strong> Bank account details, payment card information, billing address, and transaction history</li>
                  <li><strong>Technical Data:</strong> IP address, browser type and version, device identifiers, operating system, time zone settings, and platform technologies</li>
                  <li><strong>Usage Data:</strong> Information about how you use our website, products, and services, including clickstream data and feature usage patterns</li>
                  <li><strong>Communications Data:</strong> Records of correspondence, including emails, chat transcripts, and support tickets</li>
                </ul>

                <h3 className="text-xl font-medium mt-6 mb-3">2.2 AI Interaction Data</h3>
                <p className="text-muted-foreground leading-relaxed">
                  When you use our AI-powered services, we collect data related to your interactions, including:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2 mt-3">
                  <li>Queries and prompts submitted to AI systems</li>
                  <li>AI-generated responses and outputs</li>
                  <li>Feedback and ratings on AI performance</li>
                  <li>Document uploads for AI processing (with your explicit consent)</li>
                  <li>Conversation histories and context data</li>
                </ul>

                <h3 className="text-xl font-medium mt-6 mb-3">2.3 Cookies and Tracking Technologies</h3>
                <p className="text-muted-foreground leading-relaxed">
                  We use cookies, web beacons, pixel tags, and similar tracking technologies to collect information about your browsing activities. For detailed information, please refer to our Cookie Policy section below.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">3. Legal Basis for Processing</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Under the Personal Data (Privacy) Ordinance (Cap. 486) of Hong Kong and applicable international data protection laws, we process your personal data based on the following legal grounds:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2 mt-3">
                  <li><strong>Contractual Necessity:</strong> Processing required to perform our contract with you or to take pre-contractual steps at your request</li>
                  <li><strong>Legal Obligation:</strong> Processing necessary to comply with our legal obligations under Hong Kong law and applicable regulations</li>
                  <li><strong>Legitimate Interests:</strong> Processing necessary for our legitimate business interests, provided these do not override your fundamental rights</li>
                  <li><strong>Consent:</strong> Where you have given explicit consent for specific processing activities</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">4. Payment Information and No Refund Policy</h2>
                <div className="mt-4 p-6 bg-destructive/10 border-2 border-destructive/30 rounded-lg">
                  <p className="text-foreground font-bold text-lg mb-3">IMPORTANT: ALL SALES ARE FINAL - NO REFUNDS</p>
                  <p className="text-muted-foreground leading-relaxed">
                    When you purchase any services from Asia Grace Limited, your payment information is processed securely. Please be aware that <strong>ALL PURCHASES ARE FINAL AND NON-REFUNDABLE</strong>. No refunds will be issued under any circumstances, including but not limited to: cancellation of services, account termination, dissatisfaction with services, unused subscription periods, or any other reason. By making a purchase, you acknowledge and accept this no-refund policy. For complete details, please refer to our Terms of Service.
                  </p>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">5. AI/ML Trading Services and Data Processing Disclaimer</h2>
                <div className="mt-4 p-6 bg-amber-500/10 border-2 border-amber-500/30 rounded-lg">
                  <p className="text-foreground font-bold text-lg mb-3">IMPORTANT: TRADING AND AI SERVICES DISCLAIMER</p>
                  <p className="text-muted-foreground leading-relaxed">
                    Our AI/ML-powered trading signals and automated trading services process market data and generate outputs based on algorithmic analysis. Please be aware of the following:
                  </p>
                </div>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2 mt-4">
                  <li><strong>AI-Generated Content:</strong> All trading signals, market analysis, and automated trading operations are generated by artificial intelligence and machine learning systems based on prevailing market conditions</li>
                  <li><strong>Educational Purpose Only:</strong> Our trading-related services are provided strictly for educational and informational purposes and do not constitute investment advice or recommendations</li>
                  <li><strong>No Financial Advice:</strong> Asia Grace Limited is not a licensed financial advisor, broker, or investment manager. We do not provide personalized investment recommendations</li>
                  <li><strong>Risk Acknowledgement:</strong> Trading in financial markets involves substantial risk. You are solely responsible for implementing your own risk management strategies</li>
                  <li><strong>Data Processing:</strong> We may collect and process data related to your trading preferences, risk tolerance, and account configurations to provide and improve our services</li>
                  <li><strong>No Liability:</strong> We are not responsible for any trading losses, financial damages, or other consequences arising from the use of our AI/ML trading services</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mt-4">
                  <strong>By using our trading-related services, you acknowledge that you understand these risks and accept full responsibility for your trading decisions.</strong> For complete trading risk disclosures, please refer to our Terms of Service.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">6. How We Use Your Information</h2>
                <p className="text-muted-foreground leading-relaxed">We use your personal information for the following purposes:</p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2 mt-3">
                  <li>Providing, maintaining, and improving our services and AI platform</li>
                  <li>Processing transactions and managing your account</li>
                  <li>Communicating with you about services, updates, and promotional offers</li>
                  <li>Personalizing your experience and delivering relevant content</li>
                  <li>Analyzing usage patterns to enhance platform functionality</li>
                  <li>Training and improving our AI models (with anonymized data only)</li>
                  <li>Detecting, preventing, and addressing fraud, security issues, and technical problems</li>
                  <li>Complying with legal obligations and regulatory requirements</li>
                  <li>Enforcing our terms of service and protecting our legal rights</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">7. Data Sharing and Disclosure</h2>
                <p className="text-muted-foreground leading-relaxed">We may share your personal information with:</p>
                
                <h3 className="text-xl font-medium mt-6 mb-3">7.1 Service Providers</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Third-party vendors who assist in providing our services, including cloud hosting providers, payment processors, analytics services, and customer support platforms. All service providers are contractually bound to protect your data.
                </p>

                <h3 className="text-xl font-medium mt-6 mb-3">7.2 Business Partners</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Trusted partners who collaborate with us to offer integrated services, subject to confidentiality agreements and data protection requirements.
                </p>

                <h3 className="text-xl font-medium mt-6 mb-3">7.3 Legal and Regulatory Authorities</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Government bodies, law enforcement agencies, and regulators when required by law or to protect our legal rights.
                </p>

                <h3 className="text-xl font-medium mt-6 mb-3">7.4 Corporate Transactions</h3>
                <p className="text-muted-foreground leading-relaxed">
                  In connection with mergers, acquisitions, or asset sales, your data may be transferred to the acquiring entity, subject to applicable privacy protections.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">8. International Data Transfers</h2>
                <p className="text-muted-foreground leading-relaxed">
                  As a Hong Kong-based company with global operations, we may transfer your personal data to countries outside Hong Kong. When we do so, we ensure appropriate safeguards are in place, including:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2 mt-3">
                  <li>Standard contractual clauses approved by relevant data protection authorities</li>
                  <li>Data protection agreements with third-party recipients</li>
                  <li>Compliance with applicable cross-border transfer requirements</li>
                  <li>Encryption and security measures during data transmission</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">9. Data Retention</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We retain your personal data only for as long as necessary to fulfill the purposes for which it was collected, including satisfying legal, accounting, or reporting requirements. Retention periods vary based on:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2 mt-3">
                  <li>Active account data: Duration of your account plus 7 years</li>
                  <li>Transaction records: 7 years from transaction date</li>
                  <li>Marketing preferences: Until you withdraw consent</li>
                  <li>AI interaction data: 3 years (anonymized thereafter)</li>
                  <li>Legal dispute data: Duration of dispute plus applicable limitation period</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">10. Your Rights</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Under applicable data protection laws, you have the following rights:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2 mt-3">
                  <li><strong>Right of Access:</strong> Request a copy of the personal data we hold about you</li>
                  <li><strong>Right to Rectification:</strong> Request correction of inaccurate or incomplete data</li>
                  <li><strong>Right to Erasure:</strong> Request deletion of your personal data in certain circumstances</li>
                  <li><strong>Right to Restrict Processing:</strong> Request limitation of processing in specific situations</li>
                  <li><strong>Right to Data Portability:</strong> Receive your data in a structured, machine-readable format</li>
                  <li><strong>Right to Object:</strong> Object to processing based on legitimate interests or for direct marketing</li>
                  <li><strong>Right to Withdraw Consent:</strong> Withdraw consent at any time where processing is based on consent</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mt-4">
                  To exercise any of these rights, please contact our Data Protection Officer at privacy@asiagrace.com.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">11. Data Security</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We implement comprehensive security measures to protect your personal data, including:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2 mt-3">
                  <li>AES-256 encryption for data at rest and TLS 1.3 for data in transit</li>
                  <li>Multi-factor authentication and role-based access controls</li>
                  <li>Regular security audits and penetration testing</li>
                  <li>24/7 security monitoring and incident response procedures</li>
                  <li>Employee training on data protection and security practices</li>
                  <li>Physical security controls at data center facilities</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">12. Cookie Policy</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Our website uses the following types of cookies:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2 mt-3">
                  <li><strong>Essential Cookies:</strong> Required for website functionality and cannot be disabled</li>
                  <li><strong>Performance Cookies:</strong> Help us understand how visitors interact with our website</li>
                  <li><strong>Functional Cookies:</strong> Enable personalized features and remember your preferences</li>
                  <li><strong>Marketing Cookies:</strong> Used to deliver relevant advertisements (with your consent)</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mt-4">
                  You can manage cookie preferences through your browser settings or our cookie consent tool.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">13. Children's Privacy</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Our services are not intended for individuals under the age of 18. We do not knowingly collect personal information from children. If we become aware that we have collected data from a child without parental consent, we will take steps to delete such information promptly.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">14. Changes to This Policy</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We may update this Privacy Policy from time to time to reflect changes in our practices or legal requirements. We will notify you of material changes by posting the updated policy on our website and, where appropriate, by email. We encourage you to review this policy periodically.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">15. Contact Us</h2>
                <p className="text-muted-foreground leading-relaxed">
                  If you have questions, concerns, or complaints about this Privacy Policy or our data practices, please contact:
                </p>
                <div className="mt-4 p-4 bg-muted/20 rounded-lg">
                  <p className="text-foreground font-medium">Data Protection Officer</p>
                  <p className="text-muted-foreground">Asia Grace Limited</p>
                  <p className="text-muted-foreground">Hong Kong SAR, China</p>
                  <p className="text-muted-foreground">Email: privacy@asiagrace.com</p>
                  <p className="text-muted-foreground">Phone: +852 [Phone Number]</p>
                </div>
                <p className="text-muted-foreground leading-relaxed mt-4">
                  You also have the right to lodge a complaint with the Office of the Privacy Commissioner for Personal Data in Hong Kong (www.pcpd.org.hk).
                </p>
              </section>
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
}
