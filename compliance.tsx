import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Card, CardContent } from "@/components/ui/card";
import { Shield, Lock, FileCheck, Globe, Scale, Building2 } from "lucide-react";

export default function Compliance() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4">Compliance & Regulatory Information</h1>
            <p className="text-muted-foreground">Our commitment to legal and regulatory compliance</p>
            <p className="text-muted-foreground text-sm mt-2">Last Updated: December 2024</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <Card className="text-center p-6">
              <Shield className="h-12 w-12 mx-auto mb-4 text-accent" />
              <h3 className="font-semibold mb-2">Data Protection</h3>
              <p className="text-sm text-muted-foreground">PDPO Compliant</p>
            </Card>
            <Card className="text-center p-6">
              <Lock className="h-12 w-12 mx-auto mb-4 text-accent" />
              <h3 className="font-semibold mb-2">Security Standards</h3>
              <p className="text-sm text-muted-foreground">ISO 27001 Aligned</p>
            </Card>
            <Card className="text-center p-6">
              <Scale className="h-12 w-12 mx-auto mb-4 text-accent" />
              <h3 className="font-semibold mb-2">Ethical AI</h3>
              <p className="text-sm text-muted-foreground">Responsible AI Practices</p>
            </Card>
          </div>

          <Card>
            <CardContent className="prose prose-invert max-w-none p-8 space-y-8">
              <section>
                <h2 className="text-2xl font-semibold mb-4">1. Regulatory Framework</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Asia Grace Limited operates in compliance with all applicable laws and regulations in Hong Kong and the jurisdictions where we provide services. As a Hong Kong-incorporated technology company, we are subject to and comply with the following key regulatory frameworks:
                </p>

                <h3 className="text-xl font-medium mt-6 mb-3">1.1 Hong Kong Regulations</h3>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2 mt-3">
                  <li><strong>Personal Data (Privacy) Ordinance (PDPO) (Cap. 486):</strong> Hong Kong's principal data protection legislation governing the collection, use, and handling of personal data</li>
                  <li><strong>Companies Ordinance (Cap. 622):</strong> Corporate governance and reporting requirements</li>
                  <li><strong>Electronic Transactions Ordinance (Cap. 553):</strong> Legal recognition of electronic records and digital signatures</li>
                  <li><strong>Prevention of Bribery Ordinance (Cap. 201):</strong> Anti-corruption compliance</li>
                  <li><strong>Trade Descriptions Ordinance (Cap. 362):</strong> Fair trading practices in commercial activities</li>
                  <li><strong>Competition Ordinance (Cap. 619):</strong> Fair market competition requirements</li>
                </ul>

                <h3 className="text-xl font-medium mt-6 mb-3">1.2 International Standards</h3>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2 mt-3">
                  <li><strong>General Data Protection Regulation (GDPR):</strong> For EU/EEA customers and data subjects</li>
                  <li><strong>California Consumer Privacy Act (CCPA):</strong> For California residents</li>
                  <li><strong>ISO/IEC 27001:</strong> Information security management standards</li>
                  <li><strong>SOC 2 Type II:</strong> Service organization controls for security, availability, and confidentiality</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">2. Data Protection Compliance</h2>
                
                <h3 className="text-xl font-medium mt-6 mb-3">2.1 PDPO Compliance</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Under the Personal Data (Privacy) Ordinance, we adhere to the six Data Protection Principles (DPPs):
                </p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-3 mt-3">
                  <li><strong>DPP1 - Purpose and Manner of Collection:</strong> Personal data is collected for lawful purposes directly related to our business functions, and collection methods are fair and transparent</li>
                  <li><strong>DPP2 - Accuracy and Duration of Retention:</strong> We take reasonable steps to ensure personal data is accurate and not kept longer than necessary</li>
                  <li><strong>DPP3 - Use of Personal Data:</strong> Personal data is used only for the purposes for which it was collected or directly related purposes</li>
                  <li><strong>DPP4 - Security of Personal Data:</strong> Appropriate security measures protect personal data against unauthorized access, processing, or loss</li>
                  <li><strong>DPP5 - Openness:</strong> We maintain transparency about our data practices through this policy and other disclosures</li>
                  <li><strong>DPP6 - Access and Correction:</strong> Data subjects can access and request correction of their personal data</li>
                </ul>

                <h3 className="text-xl font-medium mt-6 mb-3">2.2 Cross-Border Data Transfers</h3>
                <p className="text-muted-foreground leading-relaxed">
                  When transferring personal data outside Hong Kong, we implement appropriate safeguards including:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2 mt-3">
                  <li>Standard contractual clauses with data recipients</li>
                  <li>Adequacy assessments of destination jurisdictions</li>
                  <li>Technical measures including encryption and access controls</li>
                  <li>Binding corporate rules for intra-group transfers</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">3. Information Security</h2>
                
                <h3 className="text-xl font-medium mt-6 mb-3">3.1 Security Framework</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Our information security program is aligned with ISO 27001 standards and includes:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2 mt-3">
                  <li>Comprehensive risk assessment and management processes</li>
                  <li>Security policies and procedures covering all aspects of operations</li>
                  <li>Regular security awareness training for all employees</li>
                  <li>Incident response and business continuity planning</li>
                  <li>Continuous monitoring and improvement of security controls</li>
                </ul>

                <h3 className="text-xl font-medium mt-6 mb-3">3.2 Technical Security Controls</h3>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2 mt-3">
                  <li><strong>Encryption:</strong> AES-256 for data at rest, TLS 1.3 for data in transit</li>
                  <li><strong>Access Control:</strong> Role-based access control (RBAC) with principle of least privilege</li>
                  <li><strong>Authentication:</strong> Multi-factor authentication (MFA) for all privileged access</li>
                  <li><strong>Network Security:</strong> Firewalls, intrusion detection/prevention systems, DDoS protection</li>
                  <li><strong>Vulnerability Management:</strong> Regular vulnerability scanning and penetration testing</li>
                  <li><strong>Logging and Monitoring:</strong> Comprehensive audit logging with 24/7 security monitoring</li>
                </ul>

                <h3 className="text-xl font-medium mt-6 mb-3">3.3 Physical Security</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Our data centers and office premises maintain:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2 mt-3">
                  <li>24/7 security personnel and CCTV surveillance</li>
                  <li>Biometric and card-based access controls</li>
                  <li>Environmental controls (fire suppression, climate control)</li>
                  <li>Redundant power and network connectivity</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">4. AI Ethics and Responsible AI</h2>
                
                <h3 className="text-xl font-medium mt-6 mb-3">4.1 AI Governance Principles</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Our AI systems are developed and deployed according to the following principles:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2 mt-3">
                  <li><strong>Transparency:</strong> We are clear about when AI is being used and its capabilities and limitations</li>
                  <li><strong>Fairness:</strong> We actively work to identify and mitigate bias in AI systems</li>
                  <li><strong>Accountability:</strong> Human oversight is maintained for AI decision-making processes</li>
                  <li><strong>Privacy:</strong> AI systems are designed with privacy-by-design principles</li>
                  <li><strong>Safety:</strong> Robust testing and monitoring ensure AI systems operate safely</li>
                  <li><strong>Beneficence:</strong> AI is used to benefit users and society while minimizing harm</li>
                </ul>

                <h3 className="text-xl font-medium mt-6 mb-3">4.2 AI Risk Management</h3>
                <p className="text-muted-foreground leading-relaxed">
                  We implement comprehensive AI risk management including:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2 mt-3">
                  <li>AI impact assessments before deployment</li>
                  <li>Regular auditing of AI outputs for accuracy and bias</li>
                  <li>Human-in-the-loop processes for high-stakes decisions</li>
                  <li>Clear documentation of AI model capabilities and limitations</li>
                  <li>Ongoing monitoring and feedback mechanisms</li>
                </ul>

                <h3 className="text-xl font-medium mt-6 mb-3">4.3 Prohibited AI Uses</h3>
                <p className="text-muted-foreground leading-relaxed">
                  We prohibit the use of our AI systems for:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2 mt-3">
                  <li>Mass surveillance or tracking of individuals</li>
                  <li>Social scoring or discriminatory profiling</li>
                  <li>Weapons development or military applications</li>
                  <li>Manipulation or deception of users</li>
                  <li>Any activity that violates human rights</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">5. AI/ML Trading Services Regulatory Compliance</h2>
                <div className="mt-4 p-6 bg-amber-500/10 border-2 border-amber-500/30 rounded-lg">
                  <p className="text-foreground font-bold text-lg mb-3">IMPORTANT: TRADING SERVICES REGULATORY DISCLOSURE</p>
                  <p className="text-muted-foreground leading-relaxed">
                    Asia Grace Limited provides AI/ML-powered trading signals and automated trading services for educational and informational purposes only. We are not a licensed securities dealer, investment advisor, or financial institution.
                  </p>
                </div>
                <p className="text-muted-foreground leading-relaxed mt-4">
                  Our trading-related services comply with applicable regulations while maintaining the following important disclosures:
                </p>

                <h3 className="text-xl font-medium mt-6 mb-3">5.1 Nature of Services</h3>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2 mt-3">
                  <li>All trading signals and automated trading operations are generated by artificial intelligence (AI) and machine learning (ML) systems based on algorithmic analysis of market conditions</li>
                  <li>Our services are provided strictly for educational and informational purposes</li>
                  <li>We do not provide personalized investment advice, recommendations, or portfolio management services</li>
                  <li>Past performance of AI/ML systems is not indicative of future results</li>
                </ul>

                <h3 className="text-xl font-medium mt-6 mb-3">5.2 Risk Disclosure</h3>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2 mt-3">
                  <li>Trading in financial instruments involves substantial risk of loss and is not suitable for all investors</li>
                  <li>Users must implement their own risk management strategies and controls</li>
                  <li>Users should never trade with money they cannot afford to lose</li>
                  <li>Market conditions can change rapidly, rendering algorithmic predictions obsolete</li>
                </ul>

                <h3 className="text-xl font-medium mt-6 mb-3">5.3 Limitation of Liability</h3>
                <p className="text-muted-foreground leading-relaxed">
                  <strong>Asia Grace Limited, its directors, officers, employees, and affiliates are not responsible for any trading losses, financial damages, or other consequences arising from the use of our AI/ML trading services.</strong> Users accept full responsibility for their trading decisions and risk management.
                </p>

                <h3 className="text-xl font-medium mt-6 mb-3">5.4 Regulatory Status</h3>
                <p className="text-muted-foreground leading-relaxed">
                  We are a technology company providing software tools and educational content. We are not registered with or regulated by the Securities and Futures Commission (SFC) of Hong Kong as a licensed corporation. Our services do not constitute dealing in securities, advising on securities, or asset management as defined under the Securities and Futures Ordinance (Cap. 571).
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">6. Payment and Refund Policy Compliance</h2>
                <div className="mt-4 p-6 bg-destructive/10 border-2 border-destructive/30 rounded-lg">
                  <p className="text-foreground font-bold text-lg mb-3">STRICT NO REFUND POLICY</p>
                  <p className="text-muted-foreground leading-relaxed">
                    Asia Grace Limited maintains a strict no-refund policy for all services and products. This policy is clearly disclosed prior to purchase and is a binding term of all service agreements.
                  </p>
                </div>
                <p className="text-muted-foreground leading-relaxed mt-4">
                  Our payment and refund practices comply with Hong Kong consumer protection regulations while maintaining clear, transparent terms:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2 mt-3">
                  <li><strong>Clear Disclosure:</strong> Our no-refund policy is prominently displayed before any purchase is completed</li>
                  <li><strong>Informed Consent:</strong> Customers must acknowledge the no-refund policy before completing transactions</li>
                  <li><strong>Consistent Application:</strong> The no-refund policy applies equally to all customers without discrimination</li>
                  <li><strong>Documentation:</strong> All purchase agreements include written confirmation of the no-refund terms</li>
                  <li><strong>Secure Processing:</strong> All payments are processed through secure, PCI-compliant payment systems</li>
                  <li><strong>Record Keeping:</strong> Transaction records are maintained in accordance with regulatory requirements</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mt-4">
                  <strong>Important:</strong> By purchasing any service from Asia Grace Limited, customers expressly agree that all sales are final and no refunds will be issued under any circumstances, including service cancellation, account termination, dissatisfaction, or any other reason.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">7. Anti-Money Laundering (AML) and Know Your Customer (KYC)</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Where applicable to our services, we maintain AML/KYC procedures including:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2 mt-3">
                  <li>Customer identification and verification procedures</li>
                  <li>Enhanced due diligence for high-risk customers</li>
                  <li>Ongoing transaction monitoring</li>
                  <li>Suspicious activity reporting to relevant authorities</li>
                  <li>Regular staff training on AML requirements</li>
                  <li>Record-keeping in accordance with regulatory requirements</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">8. Anti-Corruption and Bribery</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Asia Grace Limited maintains a zero-tolerance policy toward bribery and corruption. Our anti-corruption program includes:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2 mt-3">
                  <li>Comprehensive anti-bribery policies and procedures</li>
                  <li>Due diligence on business partners and third parties</li>
                  <li>Gifts and hospitality guidelines with approval requirements</li>
                  <li>Conflict of interest disclosure requirements</li>
                  <li>Whistleblower protection and anonymous reporting channels</li>
                  <li>Regular training for all employees</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">9. Intellectual Property Protection</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We respect intellectual property rights and maintain programs to:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2 mt-3">
                  <li>Protect our proprietary technology and trade secrets</li>
                  <li>Respect third-party intellectual property rights</li>
                  <li>Respond promptly to valid IP infringement claims</li>
                  <li>Maintain proper licensing for all software and content</li>
                  <li>Train employees on IP protection and compliance</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">10. Export Controls and Sanctions</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We comply with applicable export control laws and economic sanctions, including:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2 mt-3">
                  <li>Screening customers and transactions against sanctions lists</li>
                  <li>Restricting access to services from sanctioned jurisdictions</li>
                  <li>Obtaining necessary export licenses where required</li>
                  <li>Maintaining records of export-controlled technology transfers</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">11. Business Continuity</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Our business continuity program ensures service resilience through:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2 mt-3">
                  <li>Regular business impact assessments</li>
                  <li>Documented disaster recovery procedures</li>
                  <li>Geographically distributed data centers</li>
                  <li>Regular backup and recovery testing</li>
                  <li>Crisis management and communication plans</li>
                  <li>Annual tabletop exercises and plan reviews</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">12. Vendor and Third-Party Management</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We maintain rigorous oversight of third-party relationships including:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2 mt-3">
                  <li>Due diligence assessments before vendor engagement</li>
                  <li>Contractual requirements for security and compliance</li>
                  <li>Regular monitoring and performance reviews</li>
                  <li>Right to audit provisions</li>
                  <li>Incident notification requirements</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">13. Incident Response and Breach Notification</h2>
                <p className="text-muted-foreground leading-relaxed">
                  In the event of a security incident or data breach, we will:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2 mt-3">
                  <li>Investigate and contain the incident promptly</li>
                  <li>Notify affected individuals as required by law</li>
                  <li>Report to relevant regulatory authorities within required timeframes</li>
                  <li>Document lessons learned and implement improvements</li>
                  <li>Provide support and resources to affected parties</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">14. Compliance Training and Awareness</h2>
                <p className="text-muted-foreground leading-relaxed">
                  All employees receive regular training on:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2 mt-3">
                  <li>Data protection and privacy requirements</li>
                  <li>Information security best practices</li>
                  <li>Anti-corruption and ethics</li>
                  <li>AI ethics and responsible use</li>
                  <li>Regulatory compliance obligations</li>
                  <li>Incident reporting procedures</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">15. Whistleblower Protection</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We encourage reporting of compliance concerns and protect those who report in good faith:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2 mt-3">
                  <li>Multiple confidential reporting channels available</li>
                  <li>Protection against retaliation for good faith reports</li>
                  <li>Thorough investigation of all reports</li>
                  <li>Anonymous reporting options</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">16. Compliance Certifications and Audits</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We maintain and regularly update the following:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2 mt-3">
                  <li>Annual independent security audits</li>
                  <li>Penetration testing by qualified third parties</li>
                  <li>SOC 2 Type II attestation (in progress)</li>
                  <li>ISO 27001 certification (planned)</li>
                  <li>Regular internal compliance assessments</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">17. Reporting Compliance Concerns</h2>
                <p className="text-muted-foreground leading-relaxed">
                  To report compliance concerns or seek guidance, please contact:
                </p>
                <div className="mt-4 p-4 bg-muted/20 rounded-lg">
                  <p className="text-foreground font-medium">Compliance Officer</p>
                  <p className="text-muted-foreground">Asia Grace Limited</p>
                  <p className="text-muted-foreground">Hong Kong SAR, China</p>
                  <p className="text-muted-foreground">Email: compliance@asiagrace.com</p>
                  <p className="text-muted-foreground">Confidential Hotline: +852 [Phone Number]</p>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">18. Updates to Compliance Information</h2>
                <p className="text-muted-foreground leading-relaxed">
                  This compliance information is reviewed and updated regularly to reflect changes in regulations, business practices, and industry standards. Material updates will be communicated through our website and, where appropriate, directly to affected parties.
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
