// Global tools registry
window.TOOLS_DATA = [
  {
    id:'image-tools', title:'Image Tools', icon:'fa-image', tools:[
      {name:'Image to PNG Converter', slug:'image-to-png', file:'image-to-png.html'},
      {name:'Image to JPG Converter', slug:'image-to-jpg', file:'image-to-jpg.html'},
      {name:'Image Resizer', slug:'image-resizer', file:'image-resizer.html'},
      {name:'Image Compressor', slug:'image-compressor', file:'image-compressor.html'},
      {name:'Image Cropper', slug:'image-cropper', file:'image-cropper.html'},
      {name:'Convert Image to Base64', slug:'image-to-base64', file:'image-to-base64.html'},
      {name:'Convert WebP to PNG', slug:'webp-to-png', file:'webp-to-png.html'},
      {name:'GIF Maker', slug:'gif-maker', file:'gif-maker.html'},
      {name:'QR Code Generator', slug:'qr-code-generator', file:'qr-code-generator.html'},
      {name:'Screenshot to PDF Converter', slug:'screenshot-to-pdf', file:'screenshot-to-pdf.html'}
    ]
  },
  {
    id:'seo-tools', title:'SEO Tools', icon:'fa-chart-line', tools:[
      {name:'Meta Tag Generator', slug:'meta-tag-generator', file:'meta-tag-generator.html'},
      {name:'Keyword Density Checker', slug:'keyword-density', file:'keyword-density.html'},
      {name:'Sitemap Generator', slug:'sitemap-generator', file:'sitemap-generator.html'},
      {name:'Robots.txt Generator', slug:'robots-txt-generator', file:'robots-txt-generator.html'},
      {name:'Google Index Checker', slug:'google-index-checker', file:'google-index-checker.html'},
      {name:'Domain Authority Checker', slug:'domain-authority-checker', file:'domain-authority-checker.html'},
      {name:'Backlink Checker', slug:'backlink-checker', file:'backlink-checker.html'},
      {name:'Page Speed Checker', slug:'page-speed-checker', file:'page-speed-checker.html'},
      {name:'XML Sitemap Validator', slug:'xml-sitemap-validator', file:'xml-sitemap-validator.html'},
      {name:'Mobile-Friendly Test', slug:'mobile-friendly-test', file:'mobile-friendly-test.html'}
    ]
  },
  {
    id:'text-tools', title:'Text Tools', icon:'fa-font', tools:[
      {name:'Word Counter', slug:'word-counter', file:'word-counter.html'},
      {name:'Character Counter', slug:'character-counter', file:'character-counter.html'},
      {name:'Case Converter', slug:'case-converter', file:'case-converter.html'},
      {name:'Plagiarism Checker', slug:'plagiarism-checker', file:'plagiarism-checker.html'},
      {name:'Grammar Checker', slug:'grammar-checker', file:'grammar-checker.html'},
      {name:'Text-to-Speech', slug:'text-to-speech', file:'text-to-speech.html'},
      {name:'Speech-to-Text', slug:'speech-to-text', file:'speech-to-text.html'},
      {name:'URL Encoder & Decoder', slug:'url-encode-decode', file:'url-encode-decode.html'},
      {name:'Fancy Text Generator', slug:'fancy-text-generator', file:'fancy-text-generator.html'},
      {name:'Random Text Generator', slug:'random-text-generator', file:'random-text-generator.html'}
    ]
  },
  {
    id:'developer-tools', title:'Developer Tools', icon:'fa-code', tools:[
      {name:'JSON Formatter', slug:'json-formatter', file:'json-formatter.html'},
      {name:'HTML to Markdown Converter', slug:'html-to-markdown', file:'html-to-markdown.html'},
      {name:'CSS Minifier', slug:'css-minifier', file:'css-minifier.html'},
      {name:'JavaScript Minifier', slug:'js-minifier', file:'js-minifier.html'},
      {name:'SQL Formatter', slug:'sql-formatter', file:'sql-formatter.html'},
      {name:'.htaccess Redirect Generator', slug:'htaccess-redirect-generator', file:'htaccess-redirect-generator.html'},
      {name:'Markdown to HTML Converter', slug:'markdown-to-html', file:'markdown-to-html.html'},
      {name:'Color Code Picker', slug:'color-code-picker', file:'color-code-picker.html'},
      {name:'Base64 Encoder & Decoder', slug:'base64-encode-decode', file:'base64-encode-decode.html'},
      {name:'IP Address Lookup', slug:'ip-address-lookup', file:'ip-address-lookup.html'}
    ]
  },
  {
    id:'calculators', title:'Math & Calculators', icon:'fa-calculator', tools:[
      {name:'Percentage Calculator', slug:'percentage-calculator', file:'percentage-calculator.html'},
      {name:'Age Calculator', slug:'age-calculator', file:'age-calculator.html'},
      {name:'BMI Calculator', slug:'bmi-calculator', file:'bmi-calculator.html'},
      {name:'Loan EMI Calculator', slug:'loan-emi-calculator', file:'loan-emi-calculator.html'},
      {name:'Scientific Calculator', slug:'scientific-calculator', file:'scientific-calculator.html'},
      {name:'Discount Calculator', slug:'discount-calculator', file:'discount-calculator.html'},
      {name:'Currency Converter', slug:'currency-converter', file:'currency-converter.html'},
      {name:'Time Zone Converter', slug:'time-zone-converter', file:'time-zone-converter.html'},
      {name:'Binary to Decimal Converter', slug:'binary-to-decimal', file:'binary-to-decimal.html'},
      {name:'Tip Calculator', slug:'tip-calculator', file:'tip-calculator.html'}
    ]
  },
  {
    id:'units', title:'Unit Converters', icon:'fa-ruler', tools:[
      {name:'Length Converter', slug:'length-converter', file:'length-converter.html'},
      {name:'Weight Converter', slug:'weight-converter', file:'weight-converter.html'},
      {name:'Speed Converter', slug:'speed-converter', file:'speed-converter.html'},
      {name:'Temperature Converter', slug:'temperature-converter', file:'temperature-converter.html'},
      {name:'Volume Converter', slug:'volume-converter', file:'volume-converter.html'},
      {name:'Data Storage Converter', slug:'data-storage-converter', file:'data-storage-converter.html'},
      {name:'Energy Converter', slug:'energy-converter', file:'energy-converter.html'},
      {name:'Pressure Converter', slug:'pressure-converter', file:'pressure-converter.html'},
      {name:'Fuel Efficiency Converter', slug:'fuel-efficiency-converter', file:'fuel-efficiency-converter.html'},
      {name:'Angle Converter', slug:'angle-converter', file:'angle-converter.html'}
    ]
  },
  {
    id:'security', title:'Security & Encryption', icon:'fa-shield-halved', tools:[
      {name:'MD5 Hash Generator', slug:'md5-hash', file:'md5-hash.html'},
      {name:'SHA256 Hash Generator', slug:'sha256-hash', file:'sha256-hash.html'},
      {name:'Password Generator', slug:'password-generator', file:'password-generator.html'},
      {name:'Random String Generator', slug:'random-string-generator', file:'random-string-generator.html'},
      {name:'URL Shortener', slug:'url-shortener', file:'url-shortener.html'},
      {name:'IP Geolocation Finder', slug:'ip-geolocation-finder', file:'ip-geolocation-finder.html'},
      {name:'SSL Certificate Checker', slug:'ssl-certificate-checker', file:'ssl-certificate-checker.html'},
      {name:'Whois Lookup', slug:'whois-lookup', file:'whois-lookup.html'},
      {name:'HTTP Headers Checker', slug:'http-headers-checker', file:'http-headers-checker.html'},
      {name:'Privacy Policy Generator', slug:'privacy-policy-generator', file:'privacy-policy-generator.html'}
    ]
  },
  {
    id:'social', title:'Social Media Tools', icon:'fa-hashtag', tools:[
      {name:'YouTube Thumbnail Downloader', slug:'youtube-thumbnail-downloader', file:'youtube-thumbnail-downloader.html'},
      {name:'Instagram Photo Downloader', slug:'instagram-photo-downloader', file:'instagram-photo-downloader.html'},
      {name:'Twitter Video Downloader', slug:'twitter-video-downloader', file:'twitter-video-downloader.html'},
      {name:'Facebook Video Downloader', slug:'facebook-video-downloader', file:'facebook-video-downloader.html'},
      {name:'TikTok Video Downloader', slug:'tiktok-video-downloader', file:'tiktok-video-downloader.html'},
      {name:'YouTube Tags Extractor', slug:'youtube-tags-extractor', file:'youtube-tags-extractor.html'},
      {name:'Hashtag Generator', slug:'hashtag-generator', file:'hashtag-generator.html'},
      {name:'Social Media Post Generator', slug:'social-media-post-generator', file:'social-media-post-generator.html'},
      {name:'Emoji Keyboard', slug:'emoji-keyboard', file:'emoji-keyboard.html'},
      {name:'Twitter Character Counter', slug:'twitter-character-counter', file:'twitter-character-counter.html'}
    ]
  },
  {
    id:'misc', title:'Miscellaneous', icon:'fa-sparkles', tools:[
      {name:'Barcode Generator', slug:'barcode-generator', file:'barcode-generator.html'},
      {name:'Meme Generator', slug:'meme-generator', file:'meme-generator.html'},
      {name:'Resume Builder', slug:'resume-builder', file:'resume-builder.html'},
      {name:'Invoice Generator', slug:'invoice-generator', file:'invoice-generator.html'},
      {name:'Business Name Generator', slug:'business-name-generator', file:'business-name-generator.html'},
      {name:'Lottery Number Generator', slug:'lottery-number-generator', file:'lottery-number-generator.html'},
      {name:'Flip a Coin Simulator', slug:'coin-flip-simulator', file:'coin-flip-simulator.html'},
      {name:'Random Number Generator', slug:'random-number-generator', file:'random-number-generator.html'},
      {name:'Dice Roller Simulator', slug:'dice-roller-simulator', file:'dice-roller-simulator.html'},
      {name:'Internet Speed Test', slug:'internet-speed-test', file:'internet-speed-test.html'},
      {name:'Daily Planner Creator', slug:'daily-planner-creator', file:'daily-planner-creator.html'},
      {name:'Wedding Invitation Generator', slug:'wedding-invitation-generator', file:'wedding-invitation-generator.html'},
      {name:'Story Plot Generator', slug:'story-plot-generator', file:'story-plot-generator.html'},
      {name:'E-book Creator', slug:'ebook-creator', file:'ebook-creator.html'},
      {name:'AI Chatbot Demo', slug:'ai-chatbot-demo', file:'ai-chatbot-demo.html'},
      {name:'IP Address Tracker', slug:'ip-address-tracker', file:'ip-address-tracker.html'},
      {name:'Fake Address Generator', slug:'fake-address-generator', file:'fake-address-generator.html'},
      {name:'Electric Bill Calculator', slug:'electric-bill-calculator', file:'electric-bill-calculator.html'},
      {name:'Leap Year Checker', slug:'leap-year-checker', file:'leap-year-checker.html'},
      {name:'Name to Numerology Calculator', slug:'name-numerology-calculator', file:'name-numerology-calculator.html'}
    ]
  }
];
