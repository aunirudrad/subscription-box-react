import { useEffect } from 'react';

export function TermsConditions() {
  useEffect(() => {
    document.title = 'BoxHub - Terms & Conditions';
  }, []);

  return (
    <main className="min-h-screen bg-base-100 py-12">
      <div className="container max-w-4xl">
        <h1 className="text-4xl font-bold mb-8">Terms & Conditions</h1>

        <div className="prose prose-sm md:prose-base max-w-none">
          <h2>Agreement to Terms</h2>
          <p>
            By accessing and using this website, you accept and agree to be bound by the terms and
            provision of this agreement.
          </p>

          <h2>Use License</h2>
          <p>
            Permission is granted to temporarily download one copy of the materials (information or
            software) on BoxHub's website for personal, non-commercial transitory viewing only.
            This is the grant of a license, not a transfer of title.
          </p>

          <h2>Disclaimer</h2>
          <p>
            The materials on BoxHub's website are provided on an "as is" basis. BoxHub makes no
            warranties, expressed or implied, and hereby disclaims and negates all other warranties
            including, without limitation, implied warranties or conditions of merchantability,
            fitness for a particular purpose, or non-infringement of intellectual property or other
            violation of rights.
          </p>

          <h2>Limitations</h2>
          <p>
            In no event shall BoxHub or its suppliers be liable for any damages (including, without
            limitation, damages for loss of data or profit, or due to business interruption) arising
            out of the use or inability to use the materials on BoxHub's website.
          </p>

          <h2>Accuracy of Materials</h2>
          <p>
            The materials appearing on BoxHub's website could include technical, typographical, or
            photographic errors. BoxHub does not warrant that any of the materials on its website
            are accurate, complete, or current.
          </p>

          <h2>Modifications</h2>
          <p>
            BoxHub may revise these terms of service for its website at any time without notice. By
            using this website, you are agreeing to be bound by the then current version of these
            terms of service.
          </p>

          <h2>Governing Law</h2>
          <p>
            These terms and conditions are governed by and construed in accordance with the laws of
            the jurisdiction in which BoxHub operates, and you irrevocably submit to the exclusive
            jurisdiction of the courts in that location.
          </p>

          <h2>Contact Information</h2>
          <p>
            If you have any questions about these Terms and Conditions, please contact us at
            legal@boxhub.com
          </p>
        </div>
      </div>
    </main>
  );
}
