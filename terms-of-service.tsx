import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Card, CardContent } from "@/components/ui/card";

export default function TermsOfService() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4">Terms of Service</h1>
            <p className="text-muted-foreground">Last Updated: December 2024</p>
          </div>

          <Card>
            <CardContent className="prose prose-invert max-w-none p-8 space-y-8">
              <section>
                <h2 className="text-2xl font-semibold mb-4">1. Introduction and Acceptance</h2>
                <p className="text-muted-foreground leading-relaxed">
                  These Terms of Service ("Terms") constitute a legally binding agreement between you ("User," "you," or "your") and Asia Grace Limited ("Company," "we," "us," or "our"), a company incorporated under the laws of Hong Kong Special Administrative Region. These Terms govern your access to and use of our website, applications, AI-powered enterprise platform, and all related services (collectively, the "Services").
                </p>
                <p className="text-muted-foreground leading-relaxed mt-4">
                  By accessing or using our Services, you acknowledge that you have read, understood, and agree to be bound by these Terms and our Privacy Policy. If you do not agree to these Terms, you must not access or use our Services.
                </p>
                <p className="text-muted-foreground leading-relaxed mt-4">
                  If you are using the Services on behalf of an organization, you represent and warrant that you have the authority to bind that organization to these Terms, and references to "you" shall include that organization.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">2. Definitions</h2>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                  <li><strong>"Account"</strong> means the user account created to access the Services</li>
                  <li><strong>"AI Services"</strong> means artificial intelligence features, including but not limited to chat assistants, document analysis, and automated workflows</li>
                  <li><strong>"Confidential Information"</strong> means non-public information designated as confidential or that reasonably should be understood to be confidential</li>
                  <li><strong>"Content"</strong> means all text, data, files, documents, images, and other materials uploaded, submitted, or generated through the Services</li>
                  <li><strong>"Intellectual Property Rights"</strong> means patents, copyrights, trademarks, trade secrets, and all other proprietary rights</li>
                  <li><strong>"Subscription"</strong> means your agreement to pay for access to premium features and Services</li>
                  <li><strong>"User Data"</strong> means all data, including personal data, that you submit to the Services</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">3. Account Registration and Security</h2>
                
                <h3 className="text-xl font-medium mt-6 mb-3">3.1 Account Creation</h3>
                <p className="text-muted-foreground leading-relaxed">
                  To access certain features of our Services, you must create an account. You agree to provide accurate, current, and complete information during registration and to update such information to keep it accurate and complete.
                </p>

                <h3 className="text-xl font-medium mt-6 mb-3">3.2 Account Security</h3>
                <p className="text-muted-foreground leading-relaxed">
                  You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account. You must immediately notify us of any unauthorized use of your account or any other security breach.
                </p>

                <h3 className="text-xl font-medium mt-6 mb-3">3.3 Account Requirements</h3>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2 mt-3">
                  <li>You must be at least 18 years old to create an account</li>
                  <li>You must have the legal capacity to enter into binding agreements</li>
                  <li>You must not create multiple accounts for fraudulent purposes</li>
                  <li>You must not share your account credentials with unauthorized parties</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">4. Services Description</h2>
                
                <h3 className="text-xl font-medium mt-6 mb-3">4.1 Platform Services</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Asia Grace Limited provides an enterprise-grade, AI-powered platform offering:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2 mt-3">
                  <li>AI-driven automation and workflow optimization</li>
                  <li>Algorithmic research and data analytics</li>
                  <li>Enterprise software development and integration</li>
                  <li>Document processing and intelligent Q&A systems</li>
                  <li>Market data integration and financial analytics</li>
                  <li>Custom AI model development and deployment</li>
                </ul>

                <h3 className="text-xl font-medium mt-6 mb-3">4.2 Service Modifications</h3>
                <p className="text-muted-foreground leading-relaxed">
                  We reserve the right to modify, suspend, or discontinue any aspect of the Services at any time. We will provide reasonable notice of material changes that may adversely affect your use of the Services.
                </p>

                <h3 className="text-xl font-medium mt-6 mb-3">4.3 Service Availability</h3>
                <p className="text-muted-foreground leading-relaxed">
                  While we strive for 99.9% uptime, we do not guarantee uninterrupted access to the Services. Scheduled maintenance windows will be communicated in advance when possible.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">5. AI/ML Trading Signals and Automated Trading Disclaimer</h2>
                <div className="mt-4 p-6 bg-amber-500/10 border-2 border-amber-500/30 rounded-lg">
                  <p className="text-foreground font-bold text-lg mb-3">IMPORTANT: TRADING AND INVESTMENT RISK DISCLOSURE</p>
                  <p className="text-muted-foreground leading-relaxed">
                    BY USING ANY OF OUR TRADING SIGNALS, AUTOMATED TRADING SYSTEMS, OR MARKET ANALYSIS SERVICES, YOU ACKNOWLEDGE AND AGREE TO THE FOLLOWING:
                  </p>
                </div>

                <h3 className="text-xl font-medium mt-6 mb-3">5.1 Nature of AI/ML-Generated Signals and Automated Trading</h3>
                <p className="text-muted-foreground leading-relaxed">
                  All trading signals, market analysis, algorithmic trading recommendations, and automated trading operations provided through our platform are generated entirely by artificial intelligence (AI) and machine learning (ML) systems. These systems analyze real-time and historical market data, technical indicators, and other quantitative factors to produce trading signals and execute automated trades.
                </p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2 mt-3">
                  <li>All signals and automated trades are computer-generated based on algorithmic analysis of prevailing market conditions</li>
                  <li>AI/ML models are trained on historical data and may not accurately predict future market movements</li>
                  <li>Market conditions can change rapidly and unpredictably, rendering any algorithmic prediction obsolete</li>
                  <li>Past performance of AI/ML systems is not indicative of future results</li>
                  <li>Technical failures, data errors, or system malfunctions may result in erroneous signals or trades</li>
                </ul>

                <h3 className="text-xl font-medium mt-6 mb-3">5.2 No Investment Advice or Recommendations</h3>
                <div className="mt-4 p-6 bg-destructive/10 border-2 border-destructive/30 rounded-lg">
                  <p className="text-foreground font-bold mb-3">THIS IS NOT FINANCIAL ADVICE</p>
                  <p className="text-muted-foreground leading-relaxed">
                    <strong>ASIA GRACE LIMITED DOES NOT PROVIDE INVESTMENT ADVICE, FINANCIAL ADVICE, TRADING RECOMMENDATIONS, OR ANY FORM OF PERSONALIZED FINANCIAL GUIDANCE.</strong> Our services are provided <strong>STRICTLY FOR EDUCATIONAL AND INFORMATIONAL PURPOSES ONLY</strong>.
                  </p>
                </div>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2 mt-4">
                  <li>We are <strong>NOT</strong> a registered investment advisor, broker-dealer, or financial planner</li>
                  <li>Our AI-generated signals do <strong>NOT</strong> constitute recommendations to buy, sell, or hold any financial instrument</li>
                  <li>We do <strong>NOT</strong> recommend any specific trading strategy, security, or investment approach</li>
                  <li>Any decision to trade or invest based on our signals is made <strong>SOLELY AT YOUR OWN DISCRETION</strong></li>
                  <li>You should consult with qualified financial professionals before making any investment decisions</li>
                </ul>

                <h3 className="text-xl font-medium mt-6 mb-3">5.3 Market Risk Acknowledgement</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Trading in financial markets involves substantial risk of loss and is not suitable for all investors. You acknowledge and understand that:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2 mt-3">
                  <li>Trading foreign exchange (forex), derivatives, stocks, commodities, and other financial instruments carries a high level of risk</li>
                  <li>Leverage can work against you as well as for you, magnifying both gains and losses</li>
                  <li>You may sustain a total loss of your initial investment and potentially more than your initial investment</li>
                  <li>Market volatility, economic events, geopolitical factors, and unforeseen circumstances can cause rapid and significant price movements</li>
                  <li>Liquidity conditions may prevent execution at desired prices</li>
                  <li>There is no guarantee that any trading system or strategy will be profitable</li>
                </ul>

                <h3 className="text-xl font-medium mt-6 mb-3">5.4 Your Responsibility for Risk Management</h3>
                <div className="mt-4 p-6 bg-amber-500/10 border-2 border-amber-500/30 rounded-lg">
                  <p className="text-foreground font-bold mb-3">MANAGE YOUR OWN RISK</p>
                  <p className="text-muted-foreground leading-relaxed">
                    <strong>YOU ARE SOLELY RESPONSIBLE FOR IMPLEMENTING YOUR OWN RISK MANAGEMENT STRATEGIES AND CONTROLS.</strong> Asia Grace Limited does not manage your risk on your behalf.
                  </p>
                </div>
                <p className="text-muted-foreground leading-relaxed mt-4">
                  By using our services, you acknowledge that:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2 mt-3">
                  <li>You must establish and maintain your own risk management parameters, including stop-loss levels, position sizing, and exposure limits</li>
                  <li>You must monitor your trading accounts and positions at all times when automated trading is active</li>
                  <li>You must have sufficient capital and margin to withstand potential losses</li>
                  <li>You must understand the risks associated with automated trading systems before activating them</li>
                  <li>You must be prepared to intervene manually if market conditions become unfavorable</li>
                  <li>You should never trade with money you cannot afford to lose</li>
                  <li>You should diversify your investments and not rely solely on AI-generated signals</li>
                </ul>

                <h3 className="text-xl font-medium mt-6 mb-3">5.5 Limitation of Liability for Trading Losses</h3>
                <div className="mt-4 p-6 bg-destructive/10 border-2 border-destructive/30 rounded-lg">
                  <p className="text-foreground font-bold mb-3">WE ARE NOT RESPONSIBLE FOR YOUR TRADING LOSSES</p>
                  <p className="text-muted-foreground leading-relaxed">
                    <strong>ASIA GRACE LIMITED, ITS DIRECTORS, OFFICERS, EMPLOYEES, AGENTS, AND AFFILIATES SHALL NOT BE LIABLE FOR ANY LOSSES, DAMAGES, OR COSTS ARISING FROM YOUR USE OF OUR TRADING SIGNALS, AUTOMATED TRADING SYSTEMS, OR ANY OTHER TRADING-RELATED SERVICES.</strong>
                  </p>
                </div>
                <p className="text-muted-foreground leading-relaxed mt-4">
                  This includes, but is not limited to:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2 mt-3">
                  <li>Losses resulting from following AI-generated trading signals</li>
                  <li>Losses resulting from automated trading system operations or malfunctions</li>
                  <li>Losses due to market conditions, volatility, or unfavorable price movements</li>
                  <li>Losses caused by technical failures, data errors, or connectivity issues</li>
                  <li>Losses from delayed, missed, or incorrectly executed trades</li>
                  <li>Indirect, incidental, consequential, or punitive damages of any kind</li>
                  <li>Lost profits, lost opportunities, or trading losses of any nature</li>
                </ul>

                <h3 className="text-xl font-medium mt-6 mb-3">5.6 Educational Purpose Declaration</h3>
                <p className="text-muted-foreground leading-relaxed">
                  All content, signals, analysis, and trading tools provided by Asia Grace Limited are intended <strong>PURELY FOR EDUCATIONAL PURPOSES</strong>. Our services are designed to help you learn about market dynamics, algorithmic trading concepts, and AI/ML applications in finance. They are not designed or intended to be used as the sole basis for making actual trading or investment decisions.
                </p>

                <h3 className="text-xl font-medium mt-6 mb-3">5.7 Acknowledgement and Acceptance</h3>
                <p className="text-muted-foreground leading-relaxed">
                  By using any of our trading-related services, you expressly acknowledge that you have read, understood, and agree to all the terms in this section. You confirm that you understand the risks involved in trading financial instruments and that you are solely responsible for any trading decisions you make and any resulting gains or losses.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">6. Subscription and Payment Terms</h2>
                
                <h3 className="text-xl font-medium mt-6 mb-3">6.1 Subscription Plans</h3>
                <p className="text-muted-foreground leading-relaxed">
                  We offer various subscription tiers with different features and pricing. Subscription details, including pricing, features, and limitations, are specified on our website and in your service agreement.
                </p>

                <h3 className="text-xl font-medium mt-6 mb-3">6.2 Payment Terms</h3>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2 mt-3">
                  <li>All fees are quoted and payable in Hong Kong Dollars (HKD) unless otherwise specified</li>
                  <li>Payment is due upon invoice or as specified in your subscription agreement</li>
                  <li>Late payments may incur interest at 1.5% per month or the maximum rate permitted by law</li>
                  <li>All fees are exclusive of applicable taxes, which you are responsible for paying</li>
                </ul>

                <h3 className="text-xl font-medium mt-6 mb-3">6.3 NO REFUND POLICY</h3>
                <div className="mt-4 p-6 bg-destructive/10 border-2 border-destructive/30 rounded-lg">
                  <p className="text-foreground font-bold text-lg mb-3">IMPORTANT: ALL SALES ARE FINAL - NO REFUNDS</p>
                  <p className="text-muted-foreground leading-relaxed">
                    BY PURCHASING ANY SERVICES, SUBSCRIPTIONS, OR PRODUCTS FROM ASIA GRACE LIMITED, YOU ACKNOWLEDGE AND AGREE THAT:
                  </p>
                  <ul className="list-disc pl-6 text-muted-foreground space-y-2 mt-3">
                    <li><strong>ALL PAYMENTS ARE NON-REFUNDABLE</strong> under any circumstances whatsoever</li>
                    <li><strong>NO REFUNDS</strong> will be issued for subscription cancellations, service terminations, or any other reason</li>
                    <li><strong>NO REFUNDS</strong> will be provided for unused portions of subscriptions or services</li>
                    <li><strong>NO REFUNDS</strong> will be granted for dissatisfaction with services, features, or performance</li>
                    <li><strong>NO REFUNDS</strong> will be issued for duplicate purchases, accidental purchases, or billing errors</li>
                    <li><strong>NO REFUNDS</strong> will be provided if your account is suspended or terminated for violation of these Terms</li>
                    <li><strong>NO CREDITS, EXCHANGES, OR TRANSFERS</strong> will be offered as alternatives to refunds</li>
                  </ul>
                  <p className="text-muted-foreground leading-relaxed mt-4">
                    This no-refund policy applies to all services including but not limited to: subscriptions, one-time purchases, consulting services, API access, AI services, enterprise solutions, custom development, training, and any other products or services offered by Asia Grace Limited.
                  </p>
                  <p className="text-muted-foreground leading-relaxed mt-4">
                    <strong>You are strongly advised to carefully review all service descriptions, features, and terms before making any purchase.</strong> By completing a purchase, you expressly waive any right to a refund and acknowledge that you have read and understood this policy.
                  </p>
                </div>

                <h3 className="text-xl font-medium mt-6 mb-3">6.4 Automatic Renewal</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Subscriptions automatically renew at the end of each billing period unless cancelled. You may cancel auto-renewal at any time through your account settings or by contacting customer support.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">7. Acceptable Use Policy</h2>
                
                <h3 className="text-xl font-medium mt-6 mb-3">7.1 Permitted Use</h3>
                <p className="text-muted-foreground leading-relaxed">
                  You may use the Services only for lawful purposes and in accordance with these Terms. You agree to use the Services in a manner consistent with all applicable laws, regulations, and third-party rights.
                </p>

                <h3 className="text-xl font-medium mt-6 mb-3">7.2 Prohibited Activities</h3>
                <p className="text-muted-foreground leading-relaxed">You agree NOT to:</p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2 mt-3">
                  <li>Violate any applicable law, regulation, or these Terms</li>
                  <li>Infringe upon the intellectual property rights of any third party</li>
                  <li>Transmit malware, viruses, or other harmful code</li>
                  <li>Attempt to gain unauthorized access to our systems or other users' accounts</li>
                  <li>Use the Services to harass, abuse, or harm others</li>
                  <li>Engage in any activity that could damage, disable, or impair the Services</li>
                  <li>Use automated systems (bots, scrapers) without our express written consent</li>
                  <li>Reverse engineer, decompile, or disassemble any aspect of the Services</li>
                  <li>Use AI Services to generate illegal, harmful, or deceptive content</li>
                  <li>Resell, sublicense, or redistribute the Services without authorization</li>
                  <li>Circumvent any usage limits or access controls</li>
                </ul>

                <h3 className="text-xl font-medium mt-6 mb-3">7.3 AI-Specific Restrictions</h3>
                <p className="text-muted-foreground leading-relaxed">When using AI Services, you additionally agree NOT to:</p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2 mt-3">
                  <li>Use AI outputs to make fully automated decisions affecting individuals' legal rights without human oversight</li>
                  <li>Train competing AI models using our AI outputs without authorization</li>
                  <li>Misrepresent AI-generated content as human-created without disclosure</li>
                  <li>Use AI Services for surveillance, profiling, or discriminatory purposes</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">8. Intellectual Property Rights</h2>
                
                <h3 className="text-xl font-medium mt-6 mb-3">8.1 Our Intellectual Property</h3>
                <p className="text-muted-foreground leading-relaxed">
                  All rights, title, and interest in the Services, including all software, algorithms, AI models, designs, trademarks, and content created by us, are owned by Asia Grace Limited or our licensors. Nothing in these Terms grants you any right to use our trademarks, logos, or branding without our prior written consent.
                </p>

                <h3 className="text-xl font-medium mt-6 mb-3">8.2 Your Content</h3>
                <p className="text-muted-foreground leading-relaxed">
                  You retain all rights to Content you submit to the Services. By submitting Content, you grant us a worldwide, non-exclusive, royalty-free license to use, process, and display your Content solely for the purpose of providing and improving the Services.
                </p>

                <h3 className="text-xl font-medium mt-6 mb-3">8.3 AI-Generated Content</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Content generated by our AI Services based on your inputs belongs to you, subject to our underlying intellectual property rights in the AI systems. You are responsible for reviewing AI-generated content for accuracy and appropriateness before use.
                </p>

                <h3 className="text-xl font-medium mt-6 mb-3">8.4 Feedback</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Any feedback, suggestions, or ideas you provide about the Services may be used by us without obligation or compensation to you.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">9. Confidentiality</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Both parties agree to maintain the confidentiality of Confidential Information received from the other party. Confidential Information shall not be disclosed to third parties except:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2 mt-3">
                  <li>With the disclosing party's prior written consent</li>
                  <li>To employees, contractors, or agents who need access and are bound by confidentiality obligations</li>
                  <li>As required by law, regulation, or court order</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mt-4">
                  Confidentiality obligations survive termination of these Terms for a period of five (5) years.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">10. Disclaimers and Limitations of Liability</h2>
                
                <h3 className="text-xl font-medium mt-6 mb-3">10.1 Disclaimer of Warranties</h3>
                <p className="text-muted-foreground leading-relaxed">
                  THE SERVICES ARE PROVIDED "AS IS" AND "AS AVAILABLE" WITHOUT WARRANTIES OF ANY KIND, WHETHER EXPRESS, IMPLIED, OR STATUTORY. TO THE MAXIMUM EXTENT PERMITTED BY LAW, WE DISCLAIM ALL WARRANTIES, INCLUDING IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT.
                </p>

                <h3 className="text-xl font-medium mt-6 mb-3">10.2 AI Services Disclaimer</h3>
                <p className="text-muted-foreground leading-relaxed">
                  AI SERVICES MAY PRODUCE INACCURATE, INCOMPLETE, OR BIASED OUTPUTS. AI-GENERATED CONTENT SHOULD NOT BE RELIED UPON AS THE SOLE BASIS FOR IMPORTANT DECISIONS. YOU ARE RESPONSIBLE FOR VERIFYING AI OUTPUTS AND EXERCISING APPROPRIATE JUDGMENT.
                </p>

                <h3 className="text-xl font-medium mt-6 mb-3">10.3 Limitation of Liability</h3>
                <p className="text-muted-foreground leading-relaxed">
                  TO THE MAXIMUM EXTENT PERMITTED BY LAW, ASIA GRACE LIMITED SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, OR ANY LOSS OF PROFITS, REVENUE, DATA, OR BUSINESS OPPORTUNITIES, ARISING FROM YOUR USE OF THE SERVICES.
                </p>
                <p className="text-muted-foreground leading-relaxed mt-4">
                  OUR TOTAL LIABILITY FOR ALL CLAIMS ARISING FROM THESE TERMS OR THE SERVICES SHALL NOT EXCEED THE GREATER OF: (A) THE AMOUNTS PAID BY YOU FOR THE SERVICES IN THE TWELVE (12) MONTHS PRECEDING THE CLAIM, OR (B) HKD 10,000.
                </p>

                <h3 className="text-xl font-medium mt-6 mb-3">10.4 Exclusions</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Nothing in these Terms excludes or limits liability for fraud, gross negligence, willful misconduct, or any liability that cannot be excluded by applicable law.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">11. Indemnification</h2>
                <p className="text-muted-foreground leading-relaxed">
                  You agree to indemnify, defend, and hold harmless Asia Grace Limited, its affiliates, directors, officers, employees, and agents from and against any claims, liabilities, damages, losses, and expenses (including reasonable legal fees) arising from:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2 mt-3">
                  <li>Your use of the Services</li>
                  <li>Your violation of these Terms</li>
                  <li>Your Content or User Data</li>
                  <li>Your violation of any third-party rights</li>
                  <li>Your violation of applicable laws or regulations</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">12. Term and Termination</h2>
                
                <h3 className="text-xl font-medium mt-6 mb-3">12.1 Term</h3>
                <p className="text-muted-foreground leading-relaxed">
                  These Terms remain in effect until terminated by either party as provided herein.
                </p>

                <h3 className="text-xl font-medium mt-6 mb-3">12.2 Termination by You</h3>
                <p className="text-muted-foreground leading-relaxed">
                  You may terminate your account at any time by providing written notice or using account closure features in the platform.
                </p>

                <h3 className="text-xl font-medium mt-6 mb-3">12.3 Termination by Us</h3>
                <p className="text-muted-foreground leading-relaxed">
                  We may suspend or terminate your access to the Services immediately if:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2 mt-3">
                  <li>You breach these Terms</li>
                  <li>You fail to pay applicable fees</li>
                  <li>Continued provision of Services becomes unlawful</li>
                  <li>We reasonably believe your use poses a security risk</li>
                </ul>

                <h3 className="text-xl font-medium mt-6 mb-3">12.4 Effect of Termination</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Upon termination, your right to use the Services ceases immediately. You may request export of your data within 30 days of termination. Provisions that by their nature should survive termination will remain in effect.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">13. Governing Law and Dispute Resolution</h2>
                
                <h3 className="text-xl font-medium mt-6 mb-3">13.1 Governing Law</h3>
                <p className="text-muted-foreground leading-relaxed">
                  These Terms shall be governed by and construed in accordance with the laws of the Hong Kong Special Administrative Region, without regard to its conflict of law principles.
                </p>

                <h3 className="text-xl font-medium mt-6 mb-3">13.2 Dispute Resolution</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Any dispute arising from these Terms shall first be attempted to be resolved through good faith negotiation. If negotiation fails, disputes shall be submitted to binding arbitration administered by the Hong Kong International Arbitration Centre (HKIAC) in accordance with its rules. The seat of arbitration shall be Hong Kong.
                </p>

                <h3 className="text-xl font-medium mt-6 mb-3">13.3 Jurisdiction</h3>
                <p className="text-muted-foreground leading-relaxed">
                  For matters not subject to arbitration, you agree to submit to the exclusive jurisdiction of the courts of Hong Kong.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">14. General Provisions</h2>
                
                <h3 className="text-xl font-medium mt-6 mb-3">14.1 Entire Agreement</h3>
                <p className="text-muted-foreground leading-relaxed">
                  These Terms, together with our Privacy Policy and any applicable service agreements, constitute the entire agreement between you and Asia Grace Limited regarding the Services.
                </p>

                <h3 className="text-xl font-medium mt-6 mb-3">14.2 Severability</h3>
                <p className="text-muted-foreground leading-relaxed">
                  If any provision of these Terms is found to be unenforceable, the remaining provisions will continue in full force and effect.
                </p>

                <h3 className="text-xl font-medium mt-6 mb-3">14.3 Waiver</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Our failure to enforce any right or provision of these Terms shall not constitute a waiver of such right or provision.
                </p>

                <h3 className="text-xl font-medium mt-6 mb-3">14.4 Assignment</h3>
                <p className="text-muted-foreground leading-relaxed">
                  You may not assign or transfer these Terms without our prior written consent. We may assign these Terms without restriction.
                </p>

                <h3 className="text-xl font-medium mt-6 mb-3">14.5 Amendments</h3>
                <p className="text-muted-foreground leading-relaxed">
                  We reserve the right to modify these Terms at any time. Material changes will be communicated via email or prominent notice on our website. Continued use of the Services after such changes constitutes acceptance of the modified Terms.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">15. Contact Information</h2>
                <p className="text-muted-foreground leading-relaxed">
                  For questions about these Terms of Service, please contact:
                </p>
                <div className="mt-4 p-4 bg-muted/20 rounded-lg">
                  <p className="text-foreground font-medium">Legal Department</p>
                  <p className="text-muted-foreground">Asia Grace Limited</p>
                  <p className="text-muted-foreground">Hong Kong SAR, China</p>
                  <p className="text-muted-foreground">Email: legal@asiagrace.com</p>
                  <p className="text-muted-foreground">Phone: +852 [Phone Number]</p>
                </div>
              </section>
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
}
