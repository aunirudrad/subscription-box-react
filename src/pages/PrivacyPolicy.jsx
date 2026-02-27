import { useEffect } from 'react';

export function PrivacyPolicy() {
  useEffect(() => {
    document.title = 'BoxHub - Privacy Policy';
  }, []);

  return (
    <main className="min-h-screen bg-base-100 py-12">
      <div className="container max-w-4xl">
        <h1 className="text-4xl font-bold mb-8">Privacy Policy</h1>

        <div className="prose prose-sm md:prose-base max-w-none">
          <h2>Introduction</h2>
          <p>
            BoxHub ("we," "our," or "us") is committed to protecting your privacy. This Privacy
            Policy explains how we collect, use, disclose, and safeguard your information when you
            visit our website.
          </p>

          <h2>Information We Collect</h2>
          <p>We may collect information about you in a variety of ways:</p>
          <ul>
            <li>
              <strong>Personal Information:</strong> Name, email address, mailing address, phone
              number, and payment information
            </li>
            <li>
              <strong>Account Information:</strong> Profile photo and preferences
            </li>
            <li>
              <strong>Usage Data:</strong> Pages visited, time spent on pages, and links clicked
            </li>
          </ul>

          <h2>How We Use Your Information</h2>
          <p>We use the information we collect to:</p>
          <ul>
            <li>Provide, operate, and maintain our website</li>
            <li>Improve, personalize, and expand our website</li>
            <li>Understand and analyze how you use our website</li>
            <li>Develop new products, services, and features</li>
            <li>Process your transactions and send you related information</li>
            <li>Email you regarding your account or order</li>
          </ul>

          <h2>Security</h2>
          <p>
            We use administrative, technical, and physical security measures to protect your
            personal information. However, no method of transmission over the Internet or electronic
            storage is 100% secure.
          </p>

          <h2>Contact Us</h2>
          <p>
            If you have questions or concerns about this Privacy Policy, please contact us at
            privacy@boxhub.com
          </p>
        </div>
      </div>
    </main>
  );
}
