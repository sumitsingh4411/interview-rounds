/** Companies that also have a mock interview on UIRound (uiround.com/mock-interview/<slug>), by their slug here. */
const SAME_SLUG = new Set(
  `1password abridge accenture acko activision-blizzard adobe affirm airbnb airtable airtel akamai algolia
    alibaba amazon amd amdocs amplitude anduril anthropic anyscale apple arista arm asana asml athenahealth
    ather-energy atlassian atlys autodesk bajaj-finserv bank-of-america barclays baseten best-buy bharatpe
    bigbasket birlasoft blackrock blinkit block bloomberg bosch brex browserstack byjus bytedance calendly canva
    capgemini capital-one cars24 carta cashfree cerebras cerner character-ai chargebee check-point chewy chime
    cisco citadel citi cleartrip cloudflare coforge cognition cognizant cohere cohesity coinbase confluent
    costco coupang coursera cred crowdstrike cursor cyient darwinbox databricks datadog deel delhivery deliveroo
    deloitte deutsche-bank digitalocean discord docker docusign doordash dream11 dropbox druva duolingo ebay
    elastic elevenlabs epam epic-games etsy expedia ey figma fis flexport flipkart freshworks games24x7 genpact
    github gitlab globant goldman-sachs google grab grammarly groww grubhub gusto happiest-minds harvey
    hashicorp hasura hcltech hexaware honeywell hp hsbc hubspot hudson-river-trading hugging-face ibm icertis
    imc-trading indeed infosys inmobi innovaccer instacart intel intercom intuit ixigo jane-street jetbrains jio
    jiohotstar juspay king klarna klaviyo kpit kpmg launchdarkly lenskart linear linkedin lovable lowes
    ltimindtree ltts lyft makemytrip mastercard meesho mercado-libre mercury meta microsoft miro mixpanel
    mobikwik modal mongodb monzo morgan-stanley mphasis myntra nagarro navi netflix new-relic nintendo nobroker
    notion ntt-data nubank nutanix nvidia nykaa okta ola openai optiver optum oracle oyo pagerduty palantir
    palo-alto-networks paypal paytm peloton perplexity pharmeasy phonepe pine-labs pinterest plaid policybazaar
    porter postman practo publicis-sapient pwc qualcomm quora rakuten ramp rapido razorpay redbus reddit
    reflection-ai replit retool revolut riot-games rippling rivian robinhood roblox rubrik salesforce samsara
    samsung sarvam-ai scale-ai scaler sentry servicenow sharechat shopify siemens slack slice snap snowflake
    sofi sopra-steria spacex spinny spotify sprinklr stripe suno supabase swiggy synechron synthesia target
    tata-1mg tata-elxsi tcs tech-mahindra tekion temporal tencent tesla thinking-machines thoughtworks toast
    tripadvisor tsmc twilio twitch two-sigma uber ubisoft udaan unacademy unity upgrad upstox urban-company ust
    vanta vedantu vercel verkada virtusa visa vmware walmart wayfair waymo wells-fargo whatfix wipro wise
    workday xai yellow-ai yelp zendesk zensar zepto zerodha zeta zillow zoho zomato zoom zscaler`
    .split(/\s+/),
);

/** The same company under a different slug there. */
const OTHER_SLUG = new Map(Object.entries({
  amex: 'american-express',
  booking: 'booking-com',
  cultfit: 'cult-fit',
  'de-shaw': 'd-e-shaw',
  deepmind: 'google-deepmind',
  dell: 'dell-technologies',
  dxc: 'dxc-technology',
  ea: 'electronic-arts',
  grafana: 'grafana-labs',
  jpmorgan: 'jpmorgan-chase',
  juniper: 'juniper-networks',
  mistral: 'mistral-ai',
  monday: 'monday-com',
  naukri: 'info-edge',
  persistent: 'persistent-systems',
  physicswallah: 'physics-wallah',
  sap: 'sap-labs',
  sonata: 'sonata-software',
  'tower-research': 'tower-research-capital',
  x: 'x-twitter',
}));

/** Companies whose UIRound mock interview works with a free account; the others need Pro. */
const FREE = new Set(['google', 'meta', 'amazon', 'microsoft', 'flipkart', 'uber', 'swiggy', 'razorpay', 'walmart', 'intuit']);

export function uiRoundMock(companySlug: string): { path: string; free: boolean } | null {
  const slug = SAME_SLUG.has(companySlug) ? companySlug : OTHER_SLUG.get(companySlug);
  return slug ? { path: `/mock-interview/${slug}`, free: FREE.has(slug) } : null;
}
