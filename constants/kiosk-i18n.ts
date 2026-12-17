export const KIOSK_COPY = {
  en: {
    common: {
      back: 'Back',
      continue: 'Continue',
      maintenance:
        'We are currently performing maintenance. Please try again later.',
    },
    header: {
      title: 'Banking Kiosk',
    },
    welcome: {
      heading: 'Welcome to Banking Kiosk',
      subtitle: 'Enter your Kiosk Code',
      label: 'Enter Kiosk Code',
      invalidKioskCode: 'This kiosk code is not valid. Please check it and try again.',
      networkError: 'Network error',
      noBranches:
        'No branches with counters are available. Ask an admin to add a counter first.',
      maintenance:
        'We are currently performing maintenance. Please try again later.',
      missingApiKey:
        'Supabase anon key missing. Add EXPO_PUBLIC_SUPABASE_ANON_KEY to your .env file, then restart Expo with: npx expo start -c',
    },
    branch: {
      title: 'Select Branch',
      empty: 'No branches. Go back and check your kiosk code.',
      noCounters:
        'No counters are configured for any branch. Ask an admin to add a counter before issuing tickets.',
    },
    language: {
      title: 'Choose Language',
      englishSub: 'English',
      hindiSub: 'Hindi',
    },
    service: {
      title: 'Select Service',
      empty: 'No services for this branch.',
      loadError: 'Failed to load services',
    },
    ticketType: {
      title: 'Select Ticket Type',
      standard: 'Standard',
      standardDesc: 'Regular queue for standard service',
      priority: 'Priority',
      priorityDesc: 'Faster service with priority access',
    },
    priorityType: {
      title: 'Select Priority Type',
      subtitle: 'Choose the customer category eligible for priority service',
      label: 'Priority Type',
      empty: 'No priority types for this branch.',
      loadError: 'Failed to load priority types',
    },
    customer: {
      title: 'Customer Details',
      selectedBranch: 'Selected Branch',
      selectedService: 'Selected Service',
      nameLabel: 'Name (Optional)',
      namePlaceholder: 'Name',
      phoneLabel: 'Phone Number (Optional)',
      walkInCustomer: 'Walk-in Customer',
      createError: 'Could not create ticket',
      noCounters:
        'No counters configured for this branch. Ask an admin to add a counter before issuing tickets.',
      maintenance:
        'We are currently performing maintenance. Please try again later.',
      notes: 'Created via kiosk',
    },
    summary: {
      title: 'Ticket Summary',
      branchName: 'Branch Name',
      serviceName: 'Service Name',
      ticketType: 'Ticket Type',
      ticketNumber: 'Ticket Number',
      qrCode: 'QR Code',
      printTicket: 'Print Ticket',
      sendToMobile: 'Send to Mobile',
      finish: 'Finish',
      printAlertTitle: 'Print',
      printAlertMessage: 'Send this ticket to the kiosk printer (hook printer integration here).',
      sendAlertTitle: 'Send to Mobile',
      sendAlertMessage: 'Send ticket link / SMS (hook SMS integration here).',
    },
    success: {
      headline: 'Your Ticket has been Generated Successfully',
      subtitle: 'Thank you for using our Banking Kiosk',
      generateAnother: 'Generate Another Ticket',
    },
  },
  hi: {
    common: {
      back: 'वापस',
      continue: 'आगे बढ़ें',
      maintenance: 'अभी रखरखाव चल रहा है। कृपया बाद में पुनः प्रयास करें।',
    },
    header: {
      title: 'बैंकिंग कियोस्क',
    },
    welcome: {
      heading: 'बैंकिंग कियोस्क में आपका स्वागत है',
      subtitle: 'अपना कियोस्क कोड दर्ज करें',
      label: 'कियोस्क कोड दर्ज करें',
      invalidKioskCode: 'यह कियोस्क कोड सही नहीं है। कृपया कोड जाँचकर फिर कोशिश करें।',
      networkError: 'नेटवर्क त्रुटि',
      noBranches:
        'काउंटर वाली कोई शाखा उपलब्ध नहीं है। पहले एडमिन से काउंटर जोड़वाएं।',
      maintenance: 'अभी रखरखाव चल रहा है। कृपया बाद में पुनः प्रयास करें।',
      missingApiKey:
        'Supabase anon key नहीं मिली। EXPO_PUBLIC_SUPABASE_ANON_KEY को अपनी .env फाइल में जोड़ें, फिर Expo को इस कमांड से रीस्टार्ट करें: npx expo start -c',
    },
    branch: {
      title: 'शाखा चुनें',
      empty: 'कोई शाखा नहीं मिली। वापस जाकर अपना कियोस्क कोड जांचें।',
      noCounters:
        'किसी भी शाखा पर काउंटर सेट नहीं है। टिकट जारी करने से पहले एडमिन से काउंटर जोड़वाएं।',
    },
    language: {
      title: 'भाषा चुनें',
      englishSub: 'अंग्रेजी',
      hindiSub: 'हिंदी',
    },
    service: {
      title: 'सेवा चुनें',
      empty: 'इस शाखा के लिए कोई सेवा उपलब्ध नहीं है।',
      loadError: 'सेवाएं लोड नहीं हो पाईं',
    },
    ticketType: {
      title: 'टिकट प्रकार चुनें',
      standard: 'सामान्य',
      standardDesc: 'सामान्य सेवा के लिए नियमित कतार',
      priority: 'प्राथमिकता',
      priorityDesc: 'प्राथमिकता के साथ तेज सेवा',
    },
    priorityType: {
      title: 'प्राथमिकता प्रकार चुनें',
      subtitle: 'प्राथमिकता सेवा के लिए योग्य ग्राहक श्रेणी चुनें',
      label: 'प्राथमिकता प्रकार',
      empty: 'इस शाखा के लिए कोई प्राथमिकता प्रकार उपलब्ध नहीं है।',
      loadError: 'प्राथमिकता प्रकार लोड नहीं हो पाए',
    },
    customer: {
      title: 'ग्राहक विवरण',
      selectedBranch: 'चुनी गई शाखा',
      selectedService: 'चुनी गई सेवा',
      nameLabel: 'नाम (वैकल्पिक)',
      namePlaceholder: 'नाम',
      phoneLabel: 'फोन नंबर (वैकल्पिक)',
      walkInCustomer: 'वॉक-इन ग्राहक',
      createError: 'टिकट नहीं बन पाया',
      noCounters:
        'इस शाखा पर कोई काउंटर सेट नहीं है। टिकट जारी करने से पहले एडमिन से काउंटर जोड़वाएं।',
      maintenance: 'अभी रखरखाव चल रहा है। कृपया बाद में पुनः प्रयास करें।',
      notes: 'कियोस्क से बनाया गया',
    },
    summary: {
      title: 'टिकट सारांश',
      branchName: 'शाखा का नाम',
      serviceName: 'सेवा का नाम',
      ticketType: 'टिकट प्रकार',
      ticketNumber: 'टिकट नंबर',
      qrCode: 'QR कोड',
      printTicket: 'टिकट प्रिंट करें',
      sendToMobile: 'मोबाइल पर भेजें',
      finish: 'समाप्त करें',
      printAlertTitle: 'प्रिंट',
      printAlertMessage: 'इस टिकट को कियोस्क प्रिंटर पर भेजें (यहां प्रिंटर इंटीग्रेशन जोड़ें)।',
      sendAlertTitle: 'मोबाइल पर भेजें',
      sendAlertMessage: 'टिकट लिंक / SMS भेजें (यहां SMS इंटीग्रेशन जोड़ें)।',
    },
    success: {
      headline: 'आपका टिकट सफलतापूर्वक बन गया है',
      subtitle: 'हमारे बैंकिंग कियोस्क का उपयोग करने के लिए धन्यवाद',
      generateAnother: 'दूसरा टिकट बनाएं',
    },
  },
} as const;

