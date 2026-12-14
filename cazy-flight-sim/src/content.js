export const CONTACT_EMAIL = "lakshyasharma11x@gmail.com";
export const CONTACT_PHONE_DISPLAY = "+91 98281 72321";
export const CONTACT_PHONE_LINK = "+919828172321";

export const features = [
  { icon: "🛩️", title: "Multiple aircraft", text: "Choose from a variety of airliners, from narrow-body jets to wide-body aircraft." },
  { icon: "🌍", title: "Choose your location", text: "Pick a starting airport or location and begin your flight from there." },
  { icon: "🎥", title: "Multiple cameras", text: "Switch between cockpit and external camera views during your flight." },
  { icon: "⚙️", title: "Simple settings", text: "Adjust controls and display options to suit your style and device." },
];

export const privacySections = [
  { title: "1. Information We Collect", body: ["We do not require you to create an account, and we do not ask for your name, address, phone number, or other personal details to use the App. The App may collect limited, non-personal information such as device type, operating system version, and anonymous usage or crash data to help us improve performance."] },
  { title: "2. How We Use Information", body: ["Any information collected is used only to maintain, improve, and fix issues in the App. We do not sell your information."] },
  { title: "3. Third-Party Services", body: ["The App may use third-party services such as analytics, crash reporting, and platform services from Apple or Google. These services may collect information according to their own privacy policies."] },
  { title: "4. Permissions", body: ["The App only requests permissions that are needed for its features. You can change these permissions at any time in your device settings."] },
  {
    title: "5. Users Aged 5 to 18 and Children's Privacy",
    body: ["The App is suitable for users aged 5 to 18. We take extra care with the information of children and teenagers."],
    bullets: [
      "We do not ask users for personal information such as their name, school, address, phone number, or photos.",
      "We do not knowingly collect personal information from children under 13. If you believe a child has provided personal information to us, contact us and we will delete it.",
      "Users under 18 should use the App with the knowledge of a parent or guardian.",
      "Parents or guardians can contact us at any time to ask questions or to request removal of any information related to their child.",
    ],
  },
  { title: "6. Data Security", body: ["We take reasonable measures to protect information. However, no method of transmission or storage is completely secure."] },
  { title: "7. Changes to This Policy", body: ["We may update this Privacy Policy from time to time. Any changes will be posted on this page."] },
  { title: "8. Contact Us", body: [`If you have questions about this Privacy Policy, contact us at ${CONTACT_EMAIL}.`] },
];

export const termsSections = [
  { title: "1. License", body: ["We grant you a limited, non-exclusive, non-transferable, revocable license to use the App for personal, non-commercial entertainment purposes."] },
  { title: "2. Intellectual Property", body: ["The App, including its design, aircraft models, graphics, sounds, and code, is owned by us or our licensors and is protected by applicable laws. You may not copy, modify, reverse engineer, or redistribute any part of the App except as permitted by law."] },
  { title: "3. Acceptable Use", body: ["You agree not to misuse the App, interfere with its operation, or use it for any unlawful purpose."] },
  { title: "4. Use by Younger Users", body: ["The App is intended for users aged 5 to 18. Users under 18 should use the App with the knowledge of a parent or guardian, who is responsible for supervising its use and any purchases made on the device."] },
  { title: "5. In-App Purchases", body: ["If the App offers paid features or in-app purchases, those are processed by Apple or Google under their respective terms. Purchases are generally non-refundable except as required by the platform provider."] },
  { title: "6. Disclaimer", body: ['The App is provided "as is" and "as available" for entertainment purposes. It is not intended for real-world aviation, navigation, or flight training. We do not guarantee that the App will be error-free or uninterrupted.'] },
  { title: "7. Limitation of Liability", body: ["To the maximum extent permitted by law, we are not liable for any indirect, incidental, or consequential damages arising from your use of the App."] },
  { title: "8. Termination", body: ["We may suspend or terminate your access to the App if you violate these Terms."] },
  { title: "9. Changes to Terms", body: ["We may update these Terms from time to time. Continued use of the App after changes means you accept the updated Terms."] },
  { title: "10. Governing Law", body: ["These Terms are governed by the laws of India, without regard to conflict of law principles."] },
  { title: "11. Contact", body: [`For questions about these Terms, contact ${CONTACT_EMAIL}.`] },
];

export const faqs = [
  { q: "The app is not starting or is crashing. What should I do?", a: "Make sure your device is running a supported OS version and has enough free storage. Close the app fully, restart your device, and open the app again. If the issue continues, email us with your device model and OS version." },
  { q: "How do I change the aircraft or starting location?", a: "Open the menu inside the app and choose the aircraft or location you want. Your selection will be applied when you start a new flight." },
  { q: "How do I change the camera view?", a: "Use the camera option in the in-flight controls to switch between the available camera angles." },
  { q: "How do I restore a purchase?", a: "Use the Restore Purchases option in the app's settings. Purchases are tied to your Apple ID or Google account." },
  { q: "How do I delete my data?", a: "The App does not require an account, so there is no personal profile to delete. Uninstalling the app removes locally stored app data. For any other request, email us." },
  { q: "I am a parent. How can I ask about my child's information?", a: `Email us at ${CONTACT_EMAIL} or call ${CONTACT_PHONE_DISPLAY} with your question. We will respond and remove any information related to your child on request.` },
];
