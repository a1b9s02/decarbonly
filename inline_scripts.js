
tailwind.config = {
 theme: { extend: {
 colors: { brand: {
  bg:'#FFFFFF', bgAlt:'#F7F6F2', bgCard:'#EFEDE6', border:'#E2DFD6',
  green:'#00C070', greenHover:'#00A860', greenDark:'#006640', greenLight:'#E6F9F0',
  amber:'#C49A3C', text:'#0D0F0D', muted:'#6B7A6F', mutedMed:'#4A5850',
  black:'#080A09', darkCard:'#111410', darkBorder:'#202820'
 }},
 fontFamily: { serif:['Inter','ui-sans-serif','system-ui','sans-serif'], sans:['Inter','ui-sans-serif','system-ui','sans-serif'] }
 }}
}


var RM = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

/* ===================== DATA ===================== */
var COL = {
 green:['#00C070','#E6F9F0','#006640','rgba(0,192,112,.45)'],
 blue:['#3B82F6','#EFF6FF','#1E40AF','rgba(59,130,246,.45)'],
 amber:['#C49A3C','#FBF5E6','#8A6A1F','rgba(196,154,60,.45)'],
 purple:['#7C3AED','#F5F0FF','#5B21B6','rgba(124,58,237,.45)']
};

var MODULES = [
 {id:'core',num:'01',name:'Decarbonly Core',color:'green',image:'https://images.pexels.com/photos/38804512/pexels-photo-38804512.jpeg?cs=srgb&dl=pexels-yihai-laser-2153671485-38804512.jpg&fm=jpg',imageAlt:'Modern industrial production equipment',sub:'Corporate ESG and Carbon Data Intelligence',
 short:'The shared data foundation for corporate ESG and carbon management.',
 desc:'Organise company, facility, energy, activity and emissions information in a structured data foundation. Support corporate GHG inventories, ESG indicators, evidence management and consistent calculations using documented methodologies.',
 users:'Sustainability teams, finance leaders, operations managers, ESG professionals'},
 {id:'supply',num:'02',name:'Decarbonly Supply',color:'blue',image:'https://images.pexels.com/photos/36126305/pexels-photo-36126305.jpeg?cs=srgb&dl=pexels-adrien-olichon-1257089-36126305.jpg&fm=jpg',imageAlt:'Industrial warehouse storage racks',sub:'Supply Chain and Value-Chain Intelligence',
 short:'Understand sustainability performance across suppliers and value chains.',
 desc:'Structure supplier information, Scope 3 data and sustainable procurement workflows. Support supplier assessments, customer questionnaires, evidence collection and value-chain reporting.',
 users:'Procurement teams, supply-chain leaders, sustainability managers, suppliers'},
 {id:'trade',num:'03',name:'Decarbonly Trade',color:'amber',image:'https://images.pexels.com/photos/24244232/pexels-photo-24244232.jpeg?cs=srgb&dl=pexels-diego-f-parra-33199-24244232.jpg&fm=jpg',imageAlt:'Shipping containers arranged at a port terminal',sub:'Regulatory, Reporting and Disclosure Intelligence',
 short:'Navigate reporting frameworks and relevant regulatory requirements.',
 desc:'Support businesses in understanding applicable requirements and preparing relevant information for CCTS, CBAM, BRSR, GRI, CSRD and ESRS-related work, subject to current applicability and scope.',
 users:'CFOs, compliance teams, export managers, company secretaries, ESG leads'},
 {id:'action',num:'04',name:'Decarbonly Action',color:'purple',image:'https://images.pexels.com/photos/35105428/pexels-photo-35105428.jpeg?cs=srgb&dl=pexels-quang-nguyen-vinh-222549-35105428.jpg&fm=jpg',imageAlt:'Wind and solar renewable energy installation',sub:'Decarbonisation, Climate Finance and Carbon Markets',
 short:'Translate ESG and carbon information into transition and market decisions.',
 desc:'Explore emissions-reduction opportunities, climate targets, renewable-energy options, climate finance and carbon-market developments through practical analysis and specialist advisory.',
 users:'Business leaders, CFOs, strategy teams, project developers, carbon-market participants'}
];

var SOLUTIONS = [
 {id:'esg',num:'01',tag:'ESG Strategy & Reporting',head:'Build a practical ESG programme and reporting foundation',ic:'esg',image:'https://images.pexels.com/photos/38804512/pexels-photo-38804512.jpeg?cs=srgb&dl=pexels-yihai-laser-2153671485-38804512.jpg&fm=jpg',imageAlt:'Modern manufacturing facility',
 body:["Businesses face a growing range of sustainability expectations from regulators, investors, customers, employees and business partners. The starting point is understanding which requirements are relevant, what information is available and where the organisation needs to improve.","Decarbonly helps structure this work into a practical programme with clear priorities, data owners and reporting processes."],
 strong:"We help organisations assess their current position, organise ESG information and prepare reporting outputs aligned to the agreed framework and scope.",
 bullets:["ESG diagnostic and strategy development","Materiality and stakeholder assessment support","BRSR and GRI reporting preparation","CSRD / ESRS applicability screening and gap assessment","ESG data ownership, evidence and reporting workflows"],cta:"Discuss ESG Strategy"},
 {id:'carbon',num:'02',tag:'Carbon Accounting',head:'Measure and manage corporate and product emissions',ic:'carbon',image:'https://images.pexels.com/photos/35454187/pexels-photo-35454187.jpeg?cs=srgb&dl=pexels-china-yu-200611083-35454187.jpg&fm=jpg',imageAlt:'Industrial facility with rooftop solar panels',
 body:["A credible carbon programme starts with clear organisational and operational boundaries, reliable activity data and transparent calculation methods. Companies need to understand where emissions arise, which data is available and where estimates or improvements are required.","Decarbonly supports corporate GHG accounting and selected product-level carbon work, with specialist input for complex boundaries, sector methods and life-cycle assessments."],
 strong:"We help organise activity data, apply appropriate emission factors, document assumptions and prepare reviewable carbon inventories and related outputs.",
 bullets:["Corporate Scope 1, Scope 2 and relevant Scope 3 inventories","Facility and energy data collection","Emission-factor sourcing and methodology documentation","Product carbon footprint and LCA scoping / specialist coordination","Data-quality review and evidence management"],cta:"Discuss Carbon Accounting"},
 {id:'regulatory',num:'03',tag:'Regulatory & Compliance',head:'Understand requirements and prepare for relevant obligations',ic:'cbam',image:'https://images.pexels.com/photos/24244232/pexels-photo-24244232.jpeg?cs=srgb&dl=pexels-diego-f-parra-33199-24244232.jpg&fm=jpg',imageAlt:'Commercial port and shipping containers',
 body:["Regulatory requirements vary by jurisdiction, sector, product, company size and reporting period. A useful assessment begins by confirming applicability and identifying the information, processes and independent reviews that may be required.","Decarbonly provides readiness, data preparation and advisory support for relevant sustainability and carbon mechanisms across applicable jurisdictions. Final applicability and reporting positions should be confirmed against current official requirements."],
 strong:"We help clients understand the requirement, define a practical workplan and prepare the relevant information, while coordinating independent assurance or verification where required.",
 bullets:["CBAM product and installation data support","CCTS and MRV readiness advisory","BRSR and other applicable disclosure support","CSRD / ESRS applicability and gap screening","Regulatory change tracking and implementation planning"],cta:"Discuss Regulatory Support"},
 {id:'ratings',num:'04',tag:'Ratings & Climate Targets',head:'Prepare for sustainability assessments and climate commitments',ic:'brsr',image:'https://images.pexels.com/photos/36126305/pexels-photo-36126305.jpeg?cs=srgb&dl=pexels-adrien-olichon-1257089-36126305.jpg&fm=jpg',imageAlt:'Organised industrial storage facility',
 body:["External sustainability assessments and climate-target programmes require structured evidence, credible emissions information and clear management processes. Preparation should reflect the current criteria, the organisation's circumstances and the programme owner's rules.","Decarbonly supports assessment preparation and improvement planning. Independent ratings, target validation and certification decisions remain with the relevant programme owner or authorised body."],
 strong:"We help teams understand criteria, organise evidence, identify gaps and prepare submissions or improvement plans within the agreed scope.",
 bullets:["EcoVadis assessment preparation and improvement support","SBTi target-setting readiness and submission preparation","GHG inventory and climate-target data coordination","Policy and evidence organisation","Action plans and internal ownership workshops"],cta:"Discuss Ratings & Targets"},
 {id:'transition',num:'05',tag:'Decarbonisation & Climate Finance',head:'Turn emissions insights into practical transition decisions',ic:'edu',image:'https://images.pexels.com/photos/35105428/pexels-photo-35105428.jpeg?cs=srgb&dl=pexels-quang-nguyen-vinh-222549-35105428.jpg&fm=jpg',imageAlt:'Wind turbines and solar panels',
 body:["Once a company understands its emissions and sustainability priorities, the next question is what to improve, in what sequence and with what financial implications. Decarbonisation plans need to consider operational realities, investment requirements and available options.","Decarbonly helps structure opportunity assessments and transition planning, with engineering, energy, finance or technical specialists involved where appropriate."],
 strong:"We connect baseline information with potential reduction measures, business cases and climate-finance readiness.",
 bullets:["Decarbonisation roadmap development","Marginal Abatement Cost Curve scoping and analysis","Renewable-energy and PPA feasibility support","Climate and green-finance readiness","SBTi-aligned transition planning support"],cta:"Discuss Decarbonisation"},
 {id:'markets',num:'06',tag:'Carbon Markets Intelligence',head:'Understand carbon markets before making market decisions',ic:'ccts',image:'https://images.pexels.com/photos/35105428/pexels-photo-35105428.jpeg?cs=srgb&dl=pexels-quang-nguyen-vinh-222549-35105428.jpg&fm=jpg',imageAlt:'Renewable energy installation',
 body:["Carbon markets include different mechanisms, registries, methodologies, instruments and quality considerations. CCTS Carbon Credit Certificates, voluntary carbon credits and renewable-energy certificates are distinct instruments and should not be treated as interchangeable.","Decarbonly's initial focus is market intelligence and advisory: helping businesses understand mechanisms, screen project opportunities and evaluate credit or certificate information. Transaction facilitation will be considered only where the legal and regulatory structure is appropriate."],
 strong:"We provide research, project screening and due-diligence support based on available documentation and clearly stated assumptions.",
 bullets:["CCTS and voluntary-market intelligence","Carbon project feasibility and opportunity screening","Methodology and registry research","Carbon-credit quality and documentation due diligence","Buyer strategy and environmental-attribute education"],cta:"Discuss Carbon Markets"}
];

var INDUSTRIES = [{"id":"financial","num":"01","group":"Business & Technology","name":"Financial Services & Investment","summary":"Embed ESG, climate and sustainability information into lending, investment, portfolio oversight and risk decisions.","segments":["Banks, insurers & NBFCs","Asset managers & institutional investors","Private equity, venture capital & family offices"],"focus":"Financed emissions, climate risk, portfolio ESG information, stewardship, responsible investment, operational footprint and sustainability-linked finance.","offer":"PCAF-based financed-emissions scoping; ESG and climate-risk diagnostics; portfolio-company data programmes; IFRS S1/S2, GRI and BRSR reporting support where relevant; responsible investment and sustainable-finance advisory.","frameworks":["ISSB / IFRS S1-S2","GRI","PCAF","SASB","UN PRI"],"image":"scene-office"},{"id":"professional","num":"02","group":"Business & Technology","name":"Professional Services & Corporate Operations","summary":"Help service-based businesses respond to client ESG requests, track operational impacts and establish clear governance.","segments":["Consulting, legal & accounting firms","Corporate offices & business services","Staffing, outsourcing & facility-service providers"],"focus":"Office energy, travel, commuting, purchased services, workforce metrics, ethics, client questionnaires, supplier expectations and data ownership.","offer":"Corporate GHG inventories; ESG policy and governance diagnostics; travel and purchased-services Scope 3 screening; supplier assessments; EcoVadis preparation; BRSR/GRI/IFRS disclosure support and client-questionnaire response workflows.","frameworks":["GHG Protocol","GRI","EcoVadis","ISO 14001","UN Global Compact"],"image":"scene-office"},{"id":"built","num":"03","group":"Built Environment & Energy","name":"Real Estate, Construction & Infrastructure","summary":"Assess building performance, embodied carbon, project impacts and sustainability across asset portfolios.","segments":["Real estate owners & property managers","Construction, engineering & infrastructure projects","Facilities, campuses & built-environment operators"],"focus":"Building energy and water performance, embodied carbon, materials, construction waste, supplier data, resilience and green-building metrics.","offer":"Building and portfolio carbon baselines; Scope 1–3 inventories; material/product footprint support; LCA scoping; energy and water data programmes; decarbonisation roadmaps; GRESB, LEED, IGBC and BREEAM preparation.","frameworks":["GRESB","LEED","BREEAM","GHG Protocol","ISO 14064"],"image":"scene-realestate"},{"id":"technology","num":"04","group":"Business & Technology","name":"Technology & Digital Infrastructure","summary":"Make digital operations, cloud services and connected infrastructure more transparent and resource-efficient.","segments":["IT services, SaaS & software companies","Telecommunications & network operators","Data centres, cloud & digital infrastructure"],"focus":"Cloud and hardware impacts, electricity, cooling, water, backup power, e-waste, workforce and supplier data, customer ESG questionnaires.","offer":"Corporate inventories; Scope 3 screening; cloud/data-centre energy and emissions data support; supplier ESG workflows; EcoVadis readiness; CDP and GRI reporting support; renewable energy and efficiency opportunity screening.","frameworks":["GHG Protocol","GRI","CDP","ISO 14001","ISO 50001","EcoVadis"],"image":"scene-data"},{"id":"energy","num":"05","group":"Built Environment & Energy","name":"Energy, Utilities & Natural Resources","summary":"Connect operational emissions, energy transition, resource management and carbon-market readiness.","segments":["Power generation & utilities","Renewable energy & clean technology","Oil, gas, mining & natural resources"],"focus":"Generation mix, direct and indirect emissions, methane and process emissions, energy efficiency, water and land impacts, project baselines and mechanisms.","offer":"GHG accounting; CCTS and MRV readiness where applicable; project/product carbon analysis; transition planning; renewable-energy and PPA feasibility; carbon-market project screening and methodology research.","frameworks":["GHG Protocol","ISO 14064","CDP","TNFD","SBTi","ISO 50001"],"image":"scene-renewable"},{"id":"automotive","num":"06","group":"Manufacturing & Materials","name":"Automotive, Mobility & Components","summary":"Support vehicle, component and mobility value chains with product footprints, supplier data and transition planning.","segments":["OEMs, vehicle assemblers & component makers","EV, battery and mobility technology","Aftermarket, fleet and parts suppliers"],"focus":"Production energy, process emissions, materials, product footprints, supplier disclosures, vehicle use-phase impacts, batteries, logistics and customer requirements.","offer":"Corporate and product carbon-footprint support; Scope 1–3 inventories; supplier data collection; CBAM/CCTS screening where relevant; EcoVadis and customer questionnaire readiness; LCA scoping; energy transition and decarbonisation roadmaps.","frameworks":["GHG Protocol","ISO 14064","ISO 14067","ISO 14040 / 44","EcoVadis","SBTi"],"image":"scene-factory"},{"id":"process","num":"07","group":"Manufacturing & Materials","name":"Metals, Minerals, Cement & Chemicals","summary":"Address emissions-intensive processes, energy, raw materials and product-level reporting demands.","segments":["Steel, aluminium & metal processing","Cement, glass & construction materials","Chemicals, mining, refining & process industries"],"focus":"Process and fuel emissions, electricity, production intensity, raw materials, product emissions, water, waste, by-products and carbon-market obligations.","offer":"GHG inventories and intensity metrics; product carbon-footprint and LCA scoping; CCTS readiness for applicable entities; CBAM data support for covered products; MRV documentation; transition roadmaps and abatement opportunity analysis.","frameworks":["GHG Protocol","ISO 14064","ISO 14067","ISO 14040 / 44","SBTi","ISO 50001"],"image":"scene-industrial"},{"id":"products","num":"08","group":"Manufacturing & Materials","name":"Electronics, Machinery, Textiles & Industrial Products","summary":"Turn complex product, supplier and operational data into credible environmental information and business-ready disclosures.","segments":["Electronics, electrical & machinery","Textiles, apparel materials & industrial equipment","Packaging, components & engineered products"],"focus":"Purchased materials, product footprints, process energy, supplier performance, chemicals, waste, packaging, customer requests and export requirements.","offer":"Corporate and product carbon footprints; Scope 1–3 accounting; supplier sustainability programmes; CBAM screening where product scope applies; EcoVadis readiness; LCA scoping; circularity metrics and decarbonisation plans.","frameworks":["GHG Protocol","ISO 14067","ISO 14040 / 44","GRI","EcoVadis","SBTi"],"image":"scene-warehouse"},{"id":"health","num":"09","group":"Consumer, Food & Life Sciences","name":"Healthcare & Life Sciences","summary":"Address emissions, resource use, product impacts and complex supplier ecosystems in health-related organisations.","segments":["Pharmaceuticals, biotech & life sciences","Hospitals, clinics & healthcare networks","Medical devices, diagnostics & healthcare suppliers"],"focus":"Energy-intensive operations, process emissions, cold chains, solvents, packaging, water, clinical waste, medical gases, procurement and supplier disclosures.","offer":"GHG inventories; environmental and ESG data management; supplier assessments; product carbon-footprint and LCA scoping; waste/resource metrics; GRI, EcoVadis and relevant customer reporting preparation.","frameworks":["GHG Protocol","GRI","ISO 14001","ISO 14064","EcoVadis","ISO 45001"],"image":"scene-health"},{"id":"consumer","num":"10","group":"Consumer, Food & Life Sciences","name":"Consumer Goods, Retail & E-commerce","summary":"Bring product, packaging, sourcing, logistics and customer-facing sustainability information together.","segments":["FMCG, food brands & consumer products","Retail, marketplaces & e-commerce","Fashion, apparel, footwear & lifestyle brands"],"focus":"Purchased goods, packaging, product impacts, transport, stores and warehouses, refrigerants, waste, supplier working conditions and product claims.","offer":"Scope 1–3 inventories; supplier engagement and assessments; product footprint and LCA support; packaging/circularity metrics; EcoVadis, CDP and GRI preparation; evidence-led claims review support.","frameworks":["GHG Protocol","GRI","CDP","EcoVadis","ISO 14067","B Corp"],"image":"scene-retail"},{"id":"food","num":"11","group":"Consumer, Food & Life Sciences","name":"Food, Agriculture & Beverage","summary":"Measure land, water, energy, processing, packaging and value-chain impacts across food systems.","segments":["Agriculture, agribusiness & farming","Food and beverage manufacturing","Dairy, ingredients, cold chain & food distribution"],"focus":"Land and soil, fertiliser and energy use, livestock where relevant, water, crop and ingredient sourcing, processing, refrigeration, packaging and food loss.","offer":"Corporate GHG inventories; product carbon-footprint and LCA scoping; water and waste data programmes; supplier and sourcing assessments; climate-target readiness; EUDR applicability screening for covered commodities and supply chains.","frameworks":["GHG Protocol","ISO 14067","ISO 14040 / 44","GRI","SBTi FLAG","TNFD"],"image":"scene-agri"},{"id":"mobility","num":"12","group":"Mobility & Experiences","name":"Transport, Logistics & Mobility Services","summary":"Understand fleet, fuel, freight, infrastructure and value-chain emissions across movement of people and goods.","segments":["Road freight, logistics & warehousing","Shipping, ports & maritime services","Aviation, rail, public transport & mobility services"],"focus":"Fleet fuel and electricity, freight activity, hubs and terminals, refrigerants, purchased transport, fuel transition and customer Scope 3 requests.","offer":"Corporate and fleet GHG accounting; transport-related Scope 3 analysis; route/activity-data design; CBAM supply-chain data support where relevant; transition pathways; renewable fuels and electrification opportunity screening.","frameworks":["GHG Protocol","ISO 14064","CDP","SBTi","ISO 14001","GLEC Framework"],"image":"scene-transport"},{"id":"hospitality","num":"13","group":"Mobility & Experiences","name":"Hospitality, Travel & Leisure","summary":"Improve visibility of energy, water, food, waste, procurement and guest-service impacts.","segments":["Hotels, resorts & serviced residences","Restaurants, catering & food services","Travel, leisure, venues & entertainment"],"focus":"Building energy, cooling, water, laundry, food sourcing, food waste, single-use materials, guest transport and supplier practices.","offer":"Property and group GHG inventories; energy, water and waste data programmes; sustainable procurement; supplier ESG assessments; GRI and EcoVadis readiness; decarbonisation plans and renewable-energy screening.","frameworks":["GHG Protocol","GRI","ISO 14001","ISO 50001","GSTC Criteria","EcoVadis"],"image":"scene-hospitality"},{"id":"education","num":"14","group":"Education & Institutions","name":"Education, Public Interest & Institutions","summary":"Support campuses and institutions with measurable sustainability plans, resource data and transparent reporting.","segments":["Universities, colleges & research campuses","Schools and education networks","Associations, foundations & large institutions"],"focus":"Campus energy, water, buildings, transport, waste, procurement, food services, biodiversity and community or workforce indicators.","offer":"Campus GHG inventories; ESG and sustainability diagnostics; energy/water performance data; waste and procurement programmes; climate action plans; GRI-aligned and stakeholder reporting support.","frameworks":["GHG Protocol","GRI","UN SDGs","ISO 14001","ISO 50001"],"image":"scene-campus"}];

var FRAMEWORK_GROUPS = [{"id":"reporting","num":"01","slug":"corporate-reporting","name":"Corporate Sustainability Reporting","short":"Reporting standards and disclosure frameworks for communicating sustainability impacts, risks, opportunities and performance.","intro":"A practical map of the most widely used corporate sustainability reporting and disclosure frameworks. The category includes global standards and the EU CSRD / ESRS regime because of its relevance to multinational groups and international value chains.","items":[["GRI Standards","Impact-focused reporting standards covering an organisation’s significant impacts on the economy, environment and people through Universal, Sector and Topic Standards.","Global reporting standards"],["ISSB Standards - IFRS S1 and IFRS S2","The ISSB global baseline for sustainability-related financial disclosures (IFRS S1) and climate-related disclosures (IFRS S2).","Global disclosure standards"],["CSRD and ESRS","The EU Corporate Sustainability Reporting Directive and European Sustainability Reporting Standards. Retained here because of their broad importance for companies connected to European markets and value chains.","EU reporting regime and standards"],["SASB Standards","Industry-based sustainability topics and metrics maintained by the IFRS Foundation and used alongside the ISSB standards where relevant.","Industry-based standards"],["CDP Disclosure System","A widely used environmental disclosure system covering climate change, forests, water security and related environmental topics.","Global disclosure platform"],["Integrated Reporting Framework","A framework for explaining how strategy, governance, performance and prospects create, preserve or erode value over time.","Reporting framework"],["UN Sustainable Development Goals","The 17 global goals used by organisations to map strategy, programmes and contributions to sustainable development. They are a reference framework, not a corporate reporting standard.","Global goals and alignment"]]},{"id":"carbon","num":"02","slug":"ghg-accounting","name":"GHG Accounting & Product Carbon","short":"Corporate greenhouse-gas inventories, Scope 1–3 emissions, product carbon footprints and life-cycle assessment methods.","intro":"These standards and methods help organisations define boundaries, calculate greenhouse-gas emissions, measure product footprints and improve the traceability of climate data across operations and value chains.","items":[["GHG Protocol Corporate Accounting and Reporting Standard","The widely used basis for preparing corporate greenhouse-gas inventories and reporting Scope 1 and Scope 2 emissions.","Corporate accounting standard"],["GHG Protocol Scope 2 Guidance","Requirements and guidance for accounting for purchased or acquired electricity, steam, heat and cooling, including location-based and market-based methods.","GHG accounting guidance"],["GHG Protocol Corporate Value Chain (Scope 3) Standard","A framework for identifying and accounting for indirect emissions across the 15 Scope 3 categories in an organisation’s value chain.","Value-chain accounting standard"],["GHG Protocol Product Life Cycle Accounting and Reporting Standard","A method for quantifying and reporting the greenhouse-gas emissions associated with a product’s life cycle.","Product carbon standard"],["ISO 14064-1","Requirements and guidance for quantification and reporting of greenhouse-gas emissions and removals at the organisation level.","International standard"],["ISO 14064-3","Requirements and guidance for validation and verification of greenhouse-gas statements. Independent verification is provided by an appropriately qualified external body.","Verification standard"],["ISO 14067","Principles, requirements and guidelines for quantifying the carbon footprint of products.","Product carbon standard"],["ISO 14040 and ISO 14044","Core principles, framework, requirements and guidelines for life-cycle assessment (LCA).","Life-cycle assessment standards"],["PCAF Global GHG Accounting and Reporting Standard","A methodology for financial institutions to measure and disclose greenhouse-gas emissions associated with loans and investments.","Financed-emissions methodology"]]},{"id":"transition","num":"03","slug":"climate-targets-transition","name":"Climate Targets & Transition Planning","short":"Science-based climate targets, net-zero pathways, transition plans and carbon-neutrality principles.","intro":"This category brings together widely used target-setting and transition-planning references. They help organisations translate emissions baselines into credible targets, strategies, governance and implementation plans.","items":[["SBTi Corporate Near-Term Criteria","Criteria and guidance for companies setting near-term science-based greenhouse-gas reduction targets.","Target-setting criteria"],["SBTi Corporate Net-Zero Standard","A corporate standard for setting science-based net-zero targets, including deep emissions reductions and neutralisation of residual emissions at the net-zero target year.","Net-zero target standard"],["SBTi FLAG Guidance","Guidance for companies with significant forest, land and agriculture-related emissions to set relevant science-based targets.","Sector target guidance"],["ISO 14068-1","Principles, requirements and guidance for achieving and demonstrating carbon neutrality, with emphasis on prioritising emissions reductions.","Carbon-neutrality standard"],["GFANZ Net-zero Transition Planning","Guidance for financial institutions and the real economy on transition planning, including foundations, implementation strategies, engagement and metrics.","Transition-planning guidance"],["Transition Plan Taskforce (TPT) Disclosure Framework","A framework for communicating the strategic, governance, implementation and engagement elements of a climate transition plan.","Transition-plan framework"],["ACT Assessment Methodologies","Sector-oriented methodologies used to assess the credibility and alignment of company transition strategies with low-carbon pathways.","Transition assessment methodology"]]},{"id":"environment","num":"04","slug":"environmental-management","name":"Environmental & Energy Management","short":"Environmental management systems, energy performance, water footprint and circular-economy measurement.","intro":"These internationally used standards help organisations establish management systems, improve resource efficiency, evaluate environmental impacts and measure progress on energy, water and circularity.","items":[["ISO 14001","Requirements for an environmental management system that helps organisations manage environmental responsibilities systematically.","Environmental management standard"],["ISO 50001","Requirements and guidance for establishing, implementing, maintaining and improving an energy management system.","Energy management standard"],["ISO 14046","Principles, requirements and guidelines for assessing and reporting water footprints.","Water footprint standard"],["ISO 14020 Series","Principles and requirements for environmental labels and declarations, supporting credible environmental claims and information.","Environmental claims standards"],["ISO 59004","Vocabulary, principles and guidance for the implementation of a circular economy.","Circular-economy standard"],["ISO 59020","Requirements and guidance for measuring and assessing circularity performance.","Circularity measurement standard"],["ISO 14031","Guidance on the design and use of environmental performance evaluation within an organisation.","Environmental performance guidance"]]},{"id":"nature","num":"05","slug":"nature-water-biodiversity","name":"Nature, Water & Biodiversity","short":"Nature-related dependencies, impacts, risks and opportunities, biodiversity measurement and water stewardship.","intro":"Nature-related frameworks help organisations understand dependencies and impacts on ecosystems, prioritise locations and value chains, and connect nature-related information with governance and strategy.","items":[["TNFD Recommendations","Recommendations for identifying, assessing, managing and disclosing nature-related dependencies, impacts, risks and opportunities.","Nature-related disclosure framework"],["TNFD LEAP Approach","A practical assessment approach covering Locate, Evaluate, Assess and Prepare steps for nature-related issues.","Assessment approach"],["Science Based Targets for Nature (SBTN)","Methods and guidance for companies to set science-based targets for nature, including land, freshwater and related systems.","Nature target-setting methods"],["GRI 101: Biodiversity 2024","A GRI Topic Standard focused on an organisation’s biodiversity-related impacts, locations and management of impacts.","Biodiversity reporting standard"],["GRI 303: Water and Effluents","A reporting standard for water-related impacts, withdrawals, discharges and management practices.","Water reporting standard"],["Alliance for Water Stewardship (AWS) Standard","A globally applicable framework for responsible water use and collaborative water stewardship at site and catchment level.","Water stewardship standard"]]},{"id":"responsible","num":"06","slug":"responsible-business-supply-chains","name":"Responsible Business & Supply Chains","short":"Human rights, labour practices, responsible business conduct, supplier due diligence and ethical value chains.","intro":"These global principles and widely used programmes help organisations assess human-rights risks, labour standards, business conduct and responsible supply-chain practices. They are complementary references, not substitutes for legal advice or local compliance screening.","items":[["UN Guiding Principles on Business and Human Rights","The global reference framework built around the state duty to protect, corporate responsibility to respect and access to remedy.","Global principles"],["OECD Guidelines for Multinational Enterprises on Responsible Business Conduct","Recommendations for responsible business conduct covering human rights, labour, environment, bribery, consumers, disclosure and due diligence.","Global responsible-business guidance"],["ILO Declaration on Fundamental Principles and Rights at Work","The ILO’s foundational principles covering freedom of association, forced labour, child labour, discrimination and a safe and healthy working environment.","International labour principles"],["UN Global Compact Ten Principles","A voluntary principles-based initiative covering human rights, labour, environment and anti-corruption.","Global corporate responsibility initiative"],["SA8000 Standard","A social accountability standard focused on decent work and management-system requirements in workplaces and supply chains.","Social accountability standard"],["Responsible Business Alliance (RBA) Code of Conduct","A widely used code for responsible business practices in global electronics and related supply chains, covering labour, health and safety, environment, ethics and management systems.","Supply-chain code"],["Sedex SMETA","A widely used social-audit methodology covering labour standards, health and safety, environment and business ethics.","Social audit methodology"],["amfori BSCI Code of Conduct","A supply-chain due-diligence and monitoring approach based on international labour and human-rights principles.","Supply-chain due-diligence programme"]]},{"id":"ratings","num":"07","slug":"esg-ratings-assessments","name":"ESG Ratings & Assessments","short":"Common sustainability ratings, supplier assessments, environmental disclosures and responsible-business certifications.","intro":"This category distinguishes ratings, questionnaires, supplier assessments and certifications from formal standards. Their methodologies, scoring rules and eligibility criteria are set by their respective providers and may change.","items":[["EcoVadis Sustainability Assessment","A supplier sustainability assessment covering Environment, Labour & Human Rights, Ethics and Sustainable Procurement.","Supplier sustainability assessment"],["CDP Disclosure System","A global environmental disclosure platform through which organisations report climate, forests and water-related information and may receive scores.","Environmental disclosure and scoring"],["S&P Global Corporate Sustainability Assessment (CSA)","An annual corporate sustainability assessment used in S&P Global sustainability research and related indices.","Corporate sustainability assessment"],["MSCI ESG Ratings","An assessment of how companies manage financially material ESG risks and opportunities, using MSCI’s proprietary methodology.","ESG rating"],["Sustainalytics ESG Risk Ratings","An assessment of a company’s unmanaged ESG risks, based on Sustainalytics’ proprietary risk framework.","ESG risk rating"],["GRESB Assessments","Benchmarks for ESG performance and management in real estate and infrastructure portfolios and assets.","Sector ESG benchmark"],["B Corp Certification","A private certification for companies assessed against defined social, environmental, governance and impact requirements.","Company certification"]]}];

var INDUSTRY_URLS = {"financial":"industries/financial-services-investment/","professional":"industries/professional-services-corporate-operations/","built":"industries/real-estate-construction-infrastructure/","technology":"industries/technology-digital-infrastructure/","energy":"industries/energy-utilities-natural-resources/","automotive":"industries/automotive-mobility-components/","process":"industries/metals-minerals-cement-chemicals/","products":"industries/electronics-machinery-textiles-products/","health":"industries/healthcare-life-sciences/","consumer":"industries/consumer-retail-ecommerce/","food":"industries/food-agriculture-beverage/","mobility":"industries/transport-logistics-mobility/","hospitality":"industries/hospitality-travel-leisure/","education":"industries/education-institutions/"};
var FRAMEWORK_URLS = {"reporting":"./frameworks/corporate-reporting/index.html","carbon":"./frameworks/ghg-accounting/index.html","transition":"./frameworks/climate-targets-transition/index.html","environment":"./frameworks/environmental-management/index.html","nature":"./frameworks/nature-water-biodiversity/index.html","responsible":"./frameworks/responsible-business-supply-chains/index.html","ratings":"./frameworks/esg-ratings-assessments/index.html"};
var SERVICE_LANDING_LINKS = [{"name": "Carbon Accounting", "url": "services/carbon-accounting/", "description": "Scope 1, 2 and 3 inventories, activity data, emission factors and LCA readiness."}, {"name": "CBAM Advisory", "url": "services/cbam-advisory/", "description": "Product scope, embedded-emissions data and verifier coordination."}, {"name": "CCTS Advisory", "url": "services/ccts-advisory/", "description": "Compliance and offset pathway screening, MRV preparation and certificate strategy."}, {"name": "EcoVadis Preparation", "url": "services/ecovadis-preparation/", "description": "Policies, evidence, gap analysis and corrective-action planning."}, {"name": "BRSR Reporting", "url": "services/brsr-reporting/", "description": "Applicability, BRSR Core data architecture and reporting preparation."}, {"name": "SBTi Target Support", "url": "services/sbti-target-support/", "description": "GHG baselines, target design, submission readiness and transition plans."}, {"name": "Carbon Markets Intelligence", "url": "services/carbon-markets-intelligence/", "description": "CCTS and voluntary market research, project screening and credit due diligence."}];

var GUIDES = {
 cbam:{t:"CBAM Readiness: A Practical Guide",d:"An introduction to product scope, embedded-emissions information, importer responsibilities and the data producers supplying covered goods may need to provide. Check current official guidance before acting."},
 ccts:{t:"CCTS: A Practical Primer",d:"An overview of the compliance and offset mechanisms, MRV concepts, institutional roles and the information businesses may need to organise."},
 brsr:{t:"ESG & Carbon Data Readiness Checklist",d:"A practical checklist covering corporate information, energy and emissions data, policies, supplier information, evidence ownership and reporting preparation."}
};

var CAL = [
 ["Ongoing","CCTS","Entities and projects within the current notified mechanisms","Check current sector coverage, targets, monitoring periods, MRV procedures and registry requirements","Current"],
 ["Annual reporting cycle","BRSR","Listed entities within current SEBI applicability","Confirm the applicable reporting, assessment or assurance requirements for the relevant reporting year","Current"],
 ["2026 onward","CBAM","Importers and installation operators dealing with covered goods","Confirm product scope, importer obligations and the applicable emissions-data and verification route","Current"],
 ["As amended","CSRD / ESRS","Companies and parent groups meeting current scope thresholds","Screen the latest rules and entity-specific thresholds before assessing reporting obligations","Review"]
];

var FAQ = [
 ["What can I approach Decarbonly for?","We support ESG strategy and reporting, corporate GHG accounting, Scope 1, 2 and 3 data, selected product-carbon work, regulatory readiness, EcoVadis and SBTi preparation, decarbonisation planning and carbon-market intelligence. The right scope depends on your organisation and requirements."],
 ["Do I need to be a large company to work with Decarbonly?","No. We work towards supporting companies at different stages, from SMEs building their first carbon inventory to larger organisations managing established ESG and reporting programmes. The scope is tailored to the business."],
 ["Does Decarbonly issue EcoVadis medals, SBTi validation or ISO certificates?","No. Decarbonly can support preparation, evidence organisation and improvement planning. Ratings, target validation, certification and independent assurance decisions remain with the relevant programme owner or authorised independent body."],
 ["What is the difference between CCTS and CBAM?","CCTS is a domestic carbon-market framework with compliance and offset mechanisms. CBAM is a carbon-border mechanism that places obligations on importers of covered goods and requires relevant emissions information from supply-chain participants. Applicability and responsibilities differ, so each case must be assessed separately."],
 ["Can Decarbonly verify my carbon footprint or CBAM data?","Decarbonly can support data preparation, calculation work within its competence and coordination with independent specialists. Formal verification or assurance must be performed by an appropriately accredited or eligible independent body where required."],
 ["Does Decarbonly trade carbon credits?","Our initial focus is carbon-market intelligence and advisory, including market research, project screening and due diligence. Any future transaction facilitation will be subject to legal and regulatory review, appropriate counterparties and clear controls."],
 ["How is pricing determined?","Fees depend on the scope, number of facilities, reporting boundaries, data quality, technical complexity, timeline and external specialist requirements. We begin with a discovery conversation and provide a defined written proposal."],
 ["Is the Decarbonly digital platform fully available?","Decarbonly is developing its digital capabilities in stages. Current engagements may use structured digital workflows and agreed tools. Any pilot or product functionality will be described accurately before a client is onboarded."]
];

var PRICING = [
 {n:"Diagnostic",sub:"For organisations defining their starting point",p:"Request a quote",per:"Focused assessment with agreed deliverables",pop:false,cta:"Request an Assessment",
 f:["ESG and carbon diagnostic","Initial review of data and documentation","Relevant framework and requirement screening","Prioritised gap and action summary"]},
 {n:"Project",sub:"For defined technical or reporting requirements",p:"Request a quote",per:"Scoped to facilities, boundaries and timeline",pop:true,cta:"Discuss a Project",
 f:["Agreed technical or reporting scope","Data collection and calculation support","Framework-specific preparation","Evidence and methodology documentation","Specialist coordination where required","Defined project review and handover"]},
 {n:"Ongoing Advisory",sub:"For organisations needing continuing support",p:"Request a quote",per:"Monthly or annual engagement, subject to scope",pop:false,cta:"Discuss Ongoing Support",
 f:["Ongoing ESG and carbon advisory","Periodic data and reporting support","Regulatory and framework updates","Action-plan and progress reviews","Selected digital workflow access where available","Agreed service and review cadence"]}
];

var FRAMES = ['GHG Protocol','Scope 1, 2 & 3','ISO 14064','ISO 14067','ISO 14040 / 44','ISO 14068-1','BRSR','GRI','IFRS S1 / S2','ESRS','SASB','CDP','TNFD','CBAM','CCTS','EU ETS','EcoVadis','SBTi','PCAF','GRESB','LEED','IGBC','BREEAM','ISO 14001','ISO 50001','UN PRI','UNGPs','OECD Due Diligence','SA8000','RBA','SMETA','ISO 26000','SBTN','EUDR','ESPR','PPWR','VCS','Gold Standard','ACR','CAR','ICVCM CCP','CORSIA','I-REC','SECR','AASB S2','California SB 253 / 261'];

var CATS = ["All","ESG","CARBON","REGULATORY","RATINGS","MARKETS"];

var POSTS = [
 {c:"ESG",t:"An ESG programme is more than a sustainability report",e:"How companies can connect governance, environmental information, people-related indicators and business priorities into a practical programme.",image:"https://images.pexels.com/photos/38804512/pexels-photo-38804512.jpeg?cs=srgb&dl=pexels-yihai-laser-2153671485-38804512.jpg&fm=jpg"},
 {c:"CARBON",t:"What a credible corporate GHG inventory needs before calculation begins",e:"Why organisational boundaries, activity data, emission factors, source records and transparent assumptions matter for Scope 1, 2 and 3 accounting.",image:"https://images.pexels.com/photos/35454187/pexels-photo-35454187.jpeg?cs=srgb&dl=pexels-china-yu-200611083-35454187.jpg&fm=jpg"},
 {c:"MARKETS",t:"CCTS and voluntary carbon credits: why the instruments must not be confused",e:"A practical introduction to different carbon-market mechanisms, registries, credit types and due-diligence questions.",image:"https://images.pexels.com/photos/35105428/pexels-photo-35105428.jpeg?cs=srgb&dl=pexels-quang-nguyen-vinh-222549-35105428.jpg&fm=jpg"}
];

var ICON = {
 cbam:'<path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5M2 12l10 5 10-5"/>',
 ccts:'<path d="M12 2a7 7 0 100 14A7 7 0 0012 2z"/><path d="M12 8v4l3 3"/>',
 brsr:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 9h6M9 12h6M9 15h4"/>',
 esg:'<path d="M3 3h18v18H3z"/><path d="M8 17V9M12 17v-5M16 17v-8"/>',
 carbon:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 edu:'<path d="M22 10v6M2 10l10-5 10 5-10 5-10-5z"/><path d="M6 12v5c0 1.5 4 3 6 3s6-1.5 6-3v-5"/>'
};
function ico(k,c){return '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="'+(c||'#006640')+'" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+ICON[k]+'</svg>';}
var CHEV = '<svg class="chev w-4 h-4 text-brand-muted flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>';

/* ===================== NAV ===================== */
var PAGES = ['home','platform','solutions','sectors','frameworks','resources','pricing','about','blog','contact'];
var LBL = {pricing:'Pricing'};
var GROUPS = [
 {label:'Platform',page:'platform',wide:true,items:MODULES.map(function(m){return {l:m.name.replace('Decarbonly ',''),d:m.sub,g:'module-'+m.id};})},
 {label:'Solutions',page:'solutions',wide:true,items:[
  {l:'All solutions',d:'Explore the full advisory catalogue',g:'solutions'},
  {l:'Carbon Accounting',d:'Corporate GHG inventories and product carbon',route:'services/carbon-accounting/'},
  {l:'CBAM Advisory',d:'Embedded emissions and importer support',route:'services/cbam-advisory/'},
  {l:'CCTS Advisory',d:'MRV, compliance and offset pathways',route:'services/ccts-advisory/'},
  {l:'EcoVadis Preparation',d:'Evidence, scoring readiness and improvement',route:'services/ecovadis-preparation/'},
  {l:'BRSR Reporting',d:'BRSR and BRSR Core data and disclosures',route:'services/brsr-reporting/'},
  {l:'SBTi Target Support',d:'Science-based targets and transition planning',route:'services/sbti-target-support/'},
  {l:'Carbon Markets Intelligence',d:'Project, credit and market due diligence',route:'services/carbon-markets-intelligence/'}
 ]},
 {label:'Industries',page:'sectors',wide:true,items:INDUSTRIES.map(function(x){return {l:x.name,d:x.summary,g:'industry-'+x.id,route:INDUSTRY_URLS[x.id]};})},
 {label:'Frameworks',page:'frameworks',wide:true,items:FRAMEWORK_GROUPS.map(function(x){return {l:x.name,d:x.items.length+' globally used references',g:'framework-'+x.id,route:FRAMEWORK_URLS[x.id]};})},
 {label:'Insights',page:'blog',items:[
  {l:'Articles & Research',d:'Ideas and practical explainers',g:'blog'},
  {l:'Guides & Checklists',d:'Downloadable resources',g:'resources'},
  {l:'Regulatory Watchlist',d:'Frameworks and review points',g:'calendar'},
  {l:'Frequently Asked Questions',d:'Common client questions',g:'faq'}
 ]},
 {label:'Company',page:'about',items:[
  {l:'About Decarbonly',d:'Our approach and principles',g:'about'},
  {l:'Contact',d:'Start a conversation',g:'contact'}
 ]}
];

var LINKCLS = 'nav-btn px-2.5 py-2 rounded-md text-brand-muted hover:text-brand-text hover:bg-brand-bgAlt transition-all';


function buildNav(){
 var h = '';
 GROUPS.forEach(function(g){
  h += '<div class="dd"><a href="#'+g.page+'" data-go="'+g.page+'" data-page="'+g.page+'" class="'+LINKCLS+' flex items-center gap-1">'+g.label+'<svg class="w-3 h-3 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg></a>';
  h += '<div class="dd-menu"><div class="dd-panel'+(g.wide?' mega':'')+'" style="min-width:'+(g.wide?'430px':'250px')+'">';
  g.items.forEach(function(it){
   var href=it.route||('#'+it.g);
   var action=it.route?'':' data-go="'+it.g+'"';
   h += '<a href="'+href+'"'+action+' class="dd-item"><span class="dd-dot"></span><span><span class="block">'+it.l+'</span>'+(it.d?'<span class="block text-xs font-normal text-brand-muted mt-0.5">'+it.d+'</span>':'')+'</span></a>';
  });
  h += '</div></div></div>';
 });
 h += '<a href="#pricing" data-go="pricing" data-page="pricing" class="'+LINKCLS+'">Pricing</a>';
 document.getElementById('desktop-nav').innerHTML = h;

 var m = '';
 GROUPS.forEach(function(g){
  m += '<details class="border-t border-brand-border"><summary class="py-3 font-semibold cursor-pointer flex justify-between items-center">'+g.label+CHEV+'</summary><div class="pb-3 pl-3 space-y-2">';
  m += '<a href="#'+g.page+'" data-go="'+g.page+'" class="block py-1 text-sm text-brand-green font-semibold">Explore '+g.label.toLowerCase()+'</a>';
  g.items.forEach(function(it){m += '<a href="'+(it.route||('#'+it.g))+'"'+(it.route?'':' data-go="'+it.g+'"')+' class="block py-1.5 text-sm text-brand-muted">'+it.l+'</a>';});
  m += '</div></details>';
 });
 m += '<a href="#pricing" data-go="pricing" class="block py-3 font-semibold border-t border-brand-border">Pricing</a>';
 m += '<a href="#contact" data-go="contact" class="block text-center bg-brand-green text-white font-semibold py-3 rounded-md mt-4">Let\'s Talk</a>';
 document.getElementById('mobile-menu').innerHTML = m;

 document.getElementById('ft-solutions').innerHTML = SOLUTIONS.map(function(s){return '<li><a href="#solution-'+s.id+'" data-go="solution-'+s.id+'" class="hover:text-white">'+s.tag+'</a></li>';}).join('');
 document.getElementById('ft-platform').innerHTML = MODULES.map(function(x){return '<li><a href="#module-'+x.id+'" data-go="module-'+x.id+'" class="hover:text-white">'+x.name+'</a></li>';}).join('');
 document.getElementById('ft-frameworks').innerHTML = FRAMEWORK_GROUPS.map(function(x){return '<li><a href="'+FRAMEWORK_URLS[x.id]+'" class="hover:text-white">'+x.name+'</a></li>';}).join('');
}

/* ===================== RENDERERS ===================== */
function renderMarquee(){
 var pills = FRAMES.map(function(f){return '<span class="mq-pill">'+f+'</span>';}).join('');
 document.getElementById('marquee-track').innerHTML = pills + pills;
}

function renderHomeModules(){
 document.getElementById('home-modules').innerHTML = MODULES.map(function(m){
 var c = COL[m.color];
 return '<article class="reveal photo-card card-lift" style="border-top:3px solid '+c[0]+'">'+
  '<div class="module-image"><img src="'+m.image+'" alt="'+m.imageAlt+'" loading="lazy"></div>'+
  '<div class="px-7 pb-7 flex flex-col flex-1"><span class="text-[10px] font-extrabold uppercase tracking-[.16em] mb-3" style="color:'+c[2]+'">Module '+m.num+'</span>'+
  '<h3 class="headline-font text-2xl font-bold mb-2">'+m.name+'</h3><p class="text-sm font-semibold mb-3" style="color:'+c[2]+'">'+m.sub+'</p>'+
  '<p class="text-sm text-brand-muted leading-relaxed mb-5 flex-1">'+m.short+'</p>'+
  '<a href="#module-'+m.id+'" data-go="module-'+m.id+'" class="arrow-nudge text-sm font-bold" style="color:'+c[2]+'">Explore capability <span>&rarr;</span></a></div></article>';
 }).join('');
}

function renderArch(){
 var h = '<div class="grid grid-cols-1 lg:grid-cols-[1fr_56px_1fr_56px_1fr_56px_1fr] gap-4 lg:gap-0 items-stretch">';
 MODULES.forEach(function(m,i){
 var c = COL[m.color];
 h += '<div class="reveal card-lift bg-white border border-brand-border rounded-lg p-6" style="border-top:3px solid '+c[0]+'"><div class="text-xs font-bold uppercase tracking-wider mb-1" style="color:'+c[2]+'">Module '+m.num+'</div><div class="headline-font text-xl font-bold mb-2">'+m.name+'</div><p class="text-sm text-brand-muted leading-relaxed">'+m.short+'</p></div>';
 if(i<3) h += '<div class="hidden lg:flex items-center px-1"><div class="flowline w-full"></div></div>';
 });
 document.getElementById('arch').innerHTML = h + '</div>';
}

function renderModules(){
 document.getElementById('platform-modules').innerHTML = MODULES.map(function(m,i){
 var c = COL[m.color], bg = (i%2===0)?'bg-white':'bg-brand-bgAlt';
 var scene = ['scene-industrial','scene-warehouse','scene-markets','scene-renewable'][i] || 'scene-solar';
 var stack = MODULES.map(function(x){
  var on = x.id===m.id;
  return '<div class="stack-step'+(on?' on':'')+'" style="'+(on?'--cr:'+c[3]+';background:'+c[0]+';border-color:'+c[0]+';color:#fff':'')+'"><span class="block text-[10px] font-extrabold opacity-70">'+x.num+'</span><span class="font-semibold text-sm">'+x.name.replace('Decarbonly ','')+'</span></div>';
 }).join('<span class="stack-arrow">&rarr;</span>');
 return '<section id="module-'+m.id+'" class="'+bg+' scene-band '+scene+' py-20 border-b border-brand-border"><div class="max-w-7xl mx-auto px-6"><div class="grid lg:grid-cols-12 gap-12 items-center">'+
  '<div class="lg:col-span-6 reveal"><p class="section-kicker">Module '+m.num+'</p><h2 class="headline-font section-title mb-3">'+m.name+'</h2><p class="font-semibold text-lg mb-5" style="color:'+c[2]+'">'+m.sub+'</p><p class="text-lg text-brand-mutedMed leading-relaxed mb-5">'+m.desc+'</p><p class="text-sm text-brand-muted mb-8"><span class="font-bold text-brand-text">Relevant to:</span> '+m.users+'</p><a href="#contact" data-go="contact" class="hero-primary btn-shine inline-block">Discuss this capability <span>&rarr;</span></a></div>'+
  '<div class="lg:col-span-6 reveal"><img class="module-detail-image" src="'+m.image+'" alt="'+m.imageAlt+'" loading="lazy"><div class="bg-white border border-brand-border rounded-md p-5 mt-5"><p class="text-[10px] font-extrabold uppercase tracking-[.16em] text-brand-muted mb-4">Connected platform architecture</p><div class="flex items-stretch gap-1">'+stack+'</div><p class="text-xs text-brand-muted leading-relaxed mt-4">The modules are designed around a shared ESG and carbon data foundation. Digital workflows are being introduced in stages as client requirements and operating processes are validated.</p></div></div>'+
  '</div></div></section>';
 }).join('');
}

var SERVICE_PATH_FOR_SOLUTION = {esg:'services/brsr-reporting/',carbon:'services/carbon-accounting/',regulatory:'services/cbam-advisory/',ratings:'services/ecovadis-preparation/',transition:'services/sbti-target-support/',markets:'services/carbon-markets-intelligence/'};

var SERVICE_PATH_FOR_SOLUTION = {esg:'services/brsr-reporting/',carbon:'services/carbon-accounting/',regulatory:'services/cbam-advisory/',ratings:'services/ecovadis-preparation/',transition:'services/sbti-target-support/',markets:'services/carbon-markets-intelligence/'};

var SERVICE_PATH_FOR_SOLUTION = {esg:'services/brsr-reporting/',carbon:'services/carbon-accounting/',regulatory:'services/cbam-advisory/',ratings:'services/ecovadis-preparation/',transition:'services/sbti-target-support/',markets:'services/carbon-markets-intelligence/'};

var SERVICE_PATH_FOR_SOLUTION = {esg:'services/brsr-reporting/',carbon:'services/carbon-accounting/',regulatory:'services/cbam-advisory/',ratings:'services/ecovadis-preparation/',transition:'services/sbti-target-support/',markets:'services/carbon-markets-intelligence/'};

var SERVICE_PATH_FOR_SOLUTION = {esg:'services/brsr-reporting/',carbon:'services/carbon-accounting/',regulatory:'services/cbam-advisory/',ratings:'services/ecovadis-preparation/',transition:'services/sbti-target-support/',markets:'services/carbon-markets-intelligence/'};

function renderSolutions(){
 document.getElementById('solutions-list').innerHTML = SOLUTIONS.map(function(s,i){
 var bg = (i%2===0)?'bg-brand-bgAlt':'bg-white';
 var scene = ['scene-industrial','scene-solar','scene-markets','scene-warehouse','scene-renewable','scene-carbon'][i] || 'scene-factory';
 return '<section id="solution-'+s.id+'" class="relative '+bg+' scene-band '+scene+' py-20 border-b border-brand-border overflow-hidden"><div class="max-w-7xl mx-auto px-6 relative">'+
  '<div class="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">'+
  '<div class="lg:col-span-5 reveal"><div class="photo-card-media rounded-sm mb-6" style="height:300px"><img class="w-full h-full object-cover" src="'+s.image+'" alt="'+s.imageAlt+'" loading="lazy"></div><p class="section-kicker">Service '+s.num+'</p><h2 class="headline-font text-3xl sm:text-4xl font-extrabold leading-tight mb-5">'+s.head+'</h2><a href="#contact" data-go="contact" class="hero-primary btn-shine inline-flex items-center gap-2">'+s.cta+' <span>&rarr;</span></a></div>'+
  '<div class="lg:col-span-7 reveal"><div class="flex items-center gap-3 mb-5"><span class="w-9 h-9 bg-brand-greenLight rounded-sm flex items-center justify-center">'+ico(s.ic)+'</span><span class="text-brand-greenDark font-extrabold text-xs uppercase tracking-[.14em]">'+s.tag+'</span></div>'+
  '<div class="space-y-4 text-brand-mutedMed leading-relaxed text-[15px]">'+s.body.map(function(p){return '<p>'+p+'</p>';}).join('')+(s.strong?'<p class="text-brand-text font-semibold">'+s.strong+'</p>':'')+'</div>'+
  '<div class="border-t border-brand-border mt-8 pt-6"><h3 class="font-extrabold text-xs uppercase tracking-[.13em] mb-5">Typical areas of support</h3><ul class="grid sm:grid-cols-2 gap-x-8 gap-y-3 text-sm text-brand-muted">'+s.bullets.map(function(b){return '<li class="flex gap-2.5"><span class="text-brand-green font-bold">&#10003;</span><span>'+b+'</span></li>';}).join('')+'</ul></div></div></div></div></section>';
 }).join('');
}

function renderSpecialistServicePages(){
 var root=document.getElementById('specialist-service-grid'); if(!root) return;
 root.innerHTML=SERVICE_LANDING_LINKS.map(function(x,i){return '<article class="specialist-card reveal"><span class="specialist-num">SPECIALIST SERVICE · '+String(i+1).padStart(2,'0')+'</span><h3>'+x.name+'</h3><p>'+x.description+'</p><a href="'+x.url+'">Explore service <span>&rarr;</span></a></article>';}).join('');
}

function renderSpecialistServicePages(){
 var root=document.getElementById('specialist-service-grid'); if(!root) return;
 root.innerHTML=SERVICE_LANDING_LINKS.map(function(x,i){return '<article class="specialist-card reveal"><span class="specialist-num">SPECIALIST SERVICE · '+String(i+1).padStart(2,'0')+'</span><h3>'+x.name+'</h3><p>'+x.description+'</p><a href="'+x.url+'">Explore service <span>&rarr;</span></a></article>';}).join('');
}

function renderSpecialistServicePages(){
 var root=document.getElementById('specialist-service-grid'); if(!root) return;
 root.innerHTML=SERVICE_LANDING_LINKS.map(function(x,i){return '<article class="specialist-card reveal"><span class="specialist-num">SPECIALIST SERVICE · '+String(i+1).padStart(2,'0')+'</span><h3>'+x.name+'</h3><p>'+x.description+'</p><a href="'+x.url+'">Explore service <span>&rarr;</span></a></article>';}).join('');
}

function renderSpecialistServicePages(){
 var root=document.getElementById('specialist-service-grid'); if(!root) return;
 root.innerHTML=SERVICE_LANDING_LINKS.map(function(x,i){return '<article class="specialist-card reveal"><span class="specialist-num">SPECIALIST SERVICE · '+String(i+1).padStart(2,'0')+'</span><h3>'+x.name+'</h3><p>'+x.description+'</p><a href="'+x.url+'">Explore service <span>&rarr;</span></a></article>';}).join('');
}

function renderSpecialistServicePages(){
 var root=document.getElementById('specialist-service-grid'); if(!root) return;
 root.innerHTML=SERVICE_LANDING_LINKS.map(function(x,i){return '<article class="specialist-card reveal"><span class="specialist-num">SPECIALIST SERVICE · '+String(i+1).padStart(2,'0')+'</span><h3>'+x.name+'</h3><p>'+x.description+'</p><a href="'+x.url+'">Explore service <span>&rarr;</span></a></article>';}).join('');
}

function renderSectors(){
 var q=document.getElementById('industry-quicknav');
 var grid=document.getElementById('industry-grid');
 var count=document.getElementById('industry-result-count');
 if(!q||!grid) return;
 var filters=[
  {id:'all',name:'All industries'},
  {id:'business',name:'Business & technology'},
  {id:'built',name:'Built environment & energy'},
  {id:'manufacturing',name:'Manufacturing & materials'},
  {id:'consumer',name:'Consumer, food & life sciences'},
  {id:'mobility',name:'Mobility & experiences'},
  {id:'education',name:'Education & institutions'}
 ];
 var family={
  financial:'business',professional:'business',technology:'business',
  built:'built',energy:'built',
  automotive:'manufacturing',process:'manufacturing',products:'manufacturing',
  health:'consumer',consumer:'consumer',food:'consumer',
  mobility:'mobility',hospitality:'mobility',education:'education'
 };
 q.innerHTML=filters.map(function(f,i){return '<button type="button" class="industry-jump'+(i===0?' is-active':'')+'" data-industry-filter="'+f.id+'" aria-pressed="'+(i===0?'true':'false')+'">'+f.name+'</button>';}).join('');
 grid.innerHTML=INDUSTRIES.map(function(g){
  var tags=g.frameworks.slice(0,4).map(function(x){return '<span class="framework-tag">'+x+'</span>';}).join('');
  return '<article id="industry-'+g.id+'" class="industry-card industry-index-card reveal card-lift" data-industry-family="'+family[g.id]+'">'+
   '<a class="industry-card-photo '+g.image+'" href="'+INDUSTRY_URLS[g.id]+'" aria-label="Explore '+g.name+'"><span class="industry-number">'+g.num+'</span><span class="industry-image-label">Industry profile</span></a>'+
   '<div class="industry-card-content"><p class="industry-eyebrow">'+g.group.toUpperCase()+' <span>· '+g.num+'</span></p>'+
   '<h3><a href="'+INDUSTRY_URLS[g.id]+'">'+g.name+'</a></h3><p class="industry-summary">'+g.summary+'</p>'+
   '<div class="industry-card-bottom"><div class="industry-tags">'+tags+'</div>'+
   '<a href="'+INDUSTRY_URLS[g.id]+'" class="industry-full-link">Explore industry profile <span>&rarr;</span></a></div></div></article>';
 }).join('');
 if(count) count.textContent='Showing all '+INDUSTRIES.length+' industries';
 q.addEventListener('click',function(e){
  var btn=e.target.closest('[data-industry-filter]'); if(!btn) return;
  var selected=btn.getAttribute('data-industry-filter');
  q.querySelectorAll('[data-industry-filter]').forEach(function(b){var on=b===btn;b.classList.toggle('is-active',on);b.setAttribute('aria-pressed',on?'true':'false');});
  var visible=0;
  grid.querySelectorAll('.industry-index-card').forEach(function(card){var show=selected==='all'||card.getAttribute('data-industry-family')===selected;card.hidden=!show;if(show)visible++;});
  if(count) count.textContent='Showing '+visible+' of '+INDUSTRIES.length+' industries';
  watch();
 });
}
function showSector(id){
 var el=document.getElementById('industry-'+id);
 if(el) el.scrollIntoView({behavior:'smooth',block:'start'});
}
function shortFrameworkName(name){
 var aliases={
  'GHG Protocol Corporate Accounting and Reporting Standard':'GHG Protocol Corporate Standard',
  'GHG Protocol Scope 2 Guidance':'Scope 2 Guidance',
  'GHG Protocol Corporate Value Chain (Scope 3) Standard':'Scope 3 Standard',
  'GHG Protocol Product Life Cycle Accounting and Reporting Standard':'Product Standard',
  'ISSB Standards - IFRS S1 and IFRS S2':'ISSB / IFRS S1–S2',
  'CDP Disclosure System':'CDP Disclosure',
  'SBTi Corporate Near-Term Criteria':'SBTi Near-Term',
  'SBTi Corporate Net-Zero Standard':'SBTi Net-Zero',
  'GFANZ Net-zero Transition Planning':'GFANZ Transition Plan',
  'OECD Guidelines for Multinational Enterprises on Responsible Business Conduct':'OECD Guidelines',
  'UN Guiding Principles on Business and Human Rights':'UN Guiding Principles',
  'Science Based Targets for Nature (SBTN)':'SBTN',
  'Alliance for Water Stewardship (AWS) Standard':'AWS Standard',
  'S&P Global Corporate Sustainability Assessment (CSA)':'S&P Global CSA',
  'Sustainalytics ESG Risk Ratings':'Sustainalytics Ratings',
  'GRESB Assessments':'GRESB'
 };
 return aliases[name]||name;
}
function renderFrameworks(){
 var root=document.getElementById('framework-grid');
 if(!root) return;
 root.innerHTML=FRAMEWORK_GROUPS.map(function(g){
  var chips=g.items.slice(0,5).map(function(item){var label=shortFrameworkName(item[0]);return '<span class="framework-overview-chip" title="'+item[0].replace(/&/g,'&amp;').replace(/"/g,'&quot;')+'">'+label+'</span>';}).join('');
  return '<article class="framework-overview-card reveal card-lift"><div class="framework-overview-top"><span class="framework-overview-num">'+g.num+'</span><span class="framework-overview-count">'+g.items.length+' references</span></div><h2>'+g.name+'</h2><p>'+g.short+'</p><div class="framework-overview-chips" aria-label="Featured references">'+chips+'</div><a href="'+FRAMEWORK_URLS[g.id]+'" class="framework-group-cta" aria-label="Explore '+g.name.replace(/"/g,'&quot;')+' frameworks" target="_self">Explore category <span aria-hidden="true">&rarr;</span></a></article>';
 }).join('');
}
function renderResources(){
 var keys = ['cbam','ccts','brsr'];
 document.getElementById('guides').innerHTML = keys.map(function(k){
 return '<div id="guide-'+k+'" class="reveal bg-white border border-brand-border rounded-md p-7 card-lift flex flex-col"><span class="w-11 h-11 bg-brand-greenLight rounded-md flex items-center justify-center mb-5">'+ico('brsr')+'</span><h3 class="headline-font text-xl font-bold mb-3">'+GUIDES[k].t+'</h3><p class="text-sm text-brand-muted leading-relaxed mb-6 flex-1">'+GUIDES[k].d+'</p><a href="#guide" data-guide="'+k+'" class="btn-shine text-center bg-brand-green hover:bg-brand-greenHover text-white font-semibold py-3 rounded-lg transition-all">Download free</a></div>';
 }).join('');
 var sc = {Live:'bg-brand-green text-white',Current:'bg-amber-500 text-white',Upcoming:'bg-blue-600 text-white',Approaching:'bg-purple-600 text-white',Review:'bg-purple-600 text-white'};
 document.getElementById('cal-body').innerHTML = CAL.map(function(r){
 return '<tr class="border-t border-brand-border"><td class="p-4 font-bold whitespace-nowrap">'+r[0]+'</td><td class="p-4 font-semibold">'+r[1]+'</td><td class="p-4 text-brand-muted">'+r[2]+'</td><td class="p-4 text-brand-muted">'+r[3]+'</td><td class="p-4"><span class="text-xs font-bold px-2.5 py-1 rounded-full '+sc[r[4]]+'">'+r[4]+'</span></td></tr>';
 }).join('');
 document.getElementById('faq-list').innerHTML = FAQ.map(function(f){
 return '<details class="tool bg-white border border-brand-border rounded-md mb-3 px-5"><summary><span class="font-semibold flex-1">'+f[0]+'</span>'+CHEV+'</summary><p class="text-sm text-brand-muted leading-relaxed pb-5 pr-6">'+f[1]+'</p></details>';
 }).join('');
}

function renderPricing(){
 document.getElementById('pricing-grid').innerHTML = PRICING.map(function(t){
 var inner = '<div class="relative bg-white rounded-lg p-8 flex flex-col h-full '+(t.pop?'':'border border-brand-border')+'" style="'+(t.pop?'border-radius:16px':'')+'">'+
  (t.pop?'<span class="absolute -top-3 left-8 bg-brand-green text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">Most popular</span>':'')+
  '<h3 class="headline-font text-2xl font-bold mb-1">'+t.n+'</h3><p class="text-sm text-brand-muted mb-6">'+t.sub+'</p>'+
  '<div class="headline-font text-2xl font-bold">'+t.p+'</div><div class="text-xs text-brand-muted mb-6 mt-1">'+t.per+'</div>'+
  '<ul class="space-y-3 text-sm text-brand-mutedMed mb-8 flex-1">'+t.f.map(function(x){return '<li class="flex gap-2.5"><span class="text-brand-green font-bold">&#10003;</span>'+x+'</li>';}).join('')+'</ul>'+
  '<a href="#contact" data-go="contact" class="btn-shine text-center font-bold py-3 rounded-lg transition-all '+(t.pop?'bg-brand-green hover:bg-brand-greenHover text-white':'border border-brand-border hover:border-brand-green')+'">'+t.cta+'</a></div>';
 return t.pop ? '<div class="reveal glow-border">'+inner+'</div>' : '<div class="reveal card-lift rounded-lg">'+inner+'</div>';
 }).join('');
}

function renderBlog(){
 document.getElementById('blog-cats').innerHTML = CATS.map(function(c,i){return '<button class="cat-btn'+(i===0?' active':'')+'" data-cat="'+c+'">'+c+'</button>';}).join('');
 var tagc = {CBAM:'bg-blue-100 text-blue-700',CCTS:'bg-green-100 text-green-700',BRSR:'bg-amber-100 text-amber-700',ESG:'bg-green-100 text-green-700',CARBON:'bg-blue-100 text-blue-700',MARKETS:'bg-amber-100 text-amber-700'};
 document.getElementById('blog-grid').innerHTML = POSTS.map(function(p){
 return '<article class="blog-card reveal photo-card card-lift" data-cat="'+p.c+'"><div class="photo-card-media"><img src="'+p.image+'" alt="Editorial image related to '+p.c.toLowerCase()+' sustainability" loading="lazy"></div><div class="photo-card-body"><div class="flex items-center justify-between mb-4"><span class="font-extrabold text-[10px] px-2.5 py-1 rounded-sm uppercase tracking-wider '+tagc[p.c]+'">'+p.c+'</span><span class="text-[10px] text-brand-muted uppercase tracking-wider">Insight preview</span></div><h3 class="headline-font text-xl font-bold mb-3 leading-snug">'+p.t+'</h3><p class="text-sm text-brand-muted leading-relaxed mb-5">'+p.e+'</p><span class="text-brand-greenDark text-sm font-bold">Article in preparation &rarr;</span></div></article>';
 }).join('');
}
function filterBlog(cat){
 document.querySelectorAll('.cat-btn').forEach(function(b){b.classList.toggle('active', b.getAttribute('data-cat')===cat);});
 var shown = 0;
 document.querySelectorAll('.blog-card').forEach(function(c){
 var ok = (cat==='All' || c.getAttribute('data-cat')===cat);
 c.style.display = ok ? 'flex' : 'none';
 if(ok) shown++;
 });
 document.getElementById('blog-empty').classList.toggle('hidden', shown>0);
}

/* ===================== ROUTING ===================== */
function pageOf(a){
 if(PAGES.indexOf(a) > -1) return a;
 if(a.indexOf('module-')===0) return 'platform';
 if(a.indexOf('solution-')===0) return 'solutions';
 if(a.indexOf('sector-')===0 || a.indexOf('industry-')===0) return 'sectors';
 if(a.indexOf('framework-')===0) return 'frameworks';
 if(a.indexOf('guide-')===0 || a==='calendar' || a==='faq') return 'resources';
 return 'home';
}
function navigateTo(a){
 a = a || 'home';
 var p = pageOf(a);
 document.querySelectorAll('.page-view').forEach(function(v){v.classList.remove('active');});
 document.getElementById('page-'+p).classList.add('active');
 document.querySelectorAll('.nav-btn').forEach(function(b){b.classList.toggle('is-active', b.getAttribute('data-page')===p);});
 if(a.indexOf('sector-')===0) showSector(a.slice(7));
 document.getElementById('mobile-menu').classList.add('hidden');
 try{history.replaceState(null,'','#'+a);}catch(e){}
 setTimeout(function(){
 var el = (a!==p && a.indexOf('sector-')!==0) ? document.getElementById(a) : null;
 if(el) el.scrollIntoView({behavior:'smooth',block:'start'}); else window.scrollTo({top:0});
 watch();
 },40);
}

/* ===================== REVEAL AND COUNTERS ===================== */
var IO = ('IntersectionObserver' in window) ? new IntersectionObserver(function(es){
 es.forEach(function(e){
 if(e.isIntersecting){
  var el = e.target;
  el.classList.add('in');
  IO.unobserve(el);
  setTimeout(function(){el.style.transitionDelay=''; el.classList.add('done');}, 1500);
 }
 });
},{threshold:0.08,rootMargin:'0px 0px -30px 0px'}) : null;

function fmt(n){return n.toLocaleString('en-IN');}
function countUp(el){
 var end = parseFloat(el.getAttribute('data-count')), pre = el.getAttribute('data-pre') || '', suf = el.getAttribute('data-suf') || '', t0 = null, dur = 1700;
 if(RM){el.textContent = pre+fmt(end)+suf; return;}
 function step(ts){
 if(t0===null) t0 = ts;
 var p = Math.min((ts-t0)/dur,1), e = 1-Math.pow(1-p,3);
 el.textContent = pre+fmt(Math.round(end*e))+suf;
 if(p<1) requestAnimationFrame(step);
 }
 requestAnimationFrame(step);
}
var IOC = ('IntersectionObserver' in window) ? new IntersectionObserver(function(es){
 es.forEach(function(e){
 if(e.isIntersecting){countUp(e.target); IOC.unobserve(e.target);}
 });
},{threshold:0.4}) : null;

function watch(){
 document.querySelectorAll('.reveal:not(.in), .draw-line:not(.in)').forEach(function(el){
 if(!IO){el.classList.add('in'); return;}
 var sibs = Array.prototype.filter.call(el.parentNode.children, function(c){return c.classList.contains('reveal');});
 var idx = sibs.indexOf(el);
 if(idx > -1) el.style.transitionDelay = ((idx%4)*90)+'ms';
 IO.observe(el);
 });
 document.querySelectorAll('.count:not(.armed)').forEach(function(el){
 el.classList.add('armed');
 if(IOC) IOC.observe(el);
 });
}

/* ===================== MODAL, FORMS, EVENTS ===================== */
function openGuide(k){
 var g = GUIDES[k] || GUIDES.cbam;
 document.getElementById('modal-title').textContent = g.t;
 document.getElementById('modal-desc').textContent = g.d;
 document.getElementById('modal-form').classList.remove('hidden');
 document.getElementById('modal-ok').classList.add('hidden');
 document.getElementById('guide-modal').classList.remove('hidden');
}
function closeGuide(){document.getElementById('guide-modal').classList.add('hidden');}

document.addEventListener('click', function(e){
 var g = e.target.closest('[data-go]');
 if(g){e.preventDefault(); navigateTo(g.getAttribute('data-go')); return;}
 var d = e.target.closest('[data-guide]');
 if(d){e.preventDefault(); openGuide(d.getAttribute('data-guide')); return;}
 var s = e.target.closest('[data-sector]');
 if(s){showSector(s.getAttribute('data-sector')); return;}
 var c = e.target.closest('[data-cat]');
 if(c && c.classList.contains('cat-btn')){filterBlog(c.getAttribute('data-cat')); return;}
 if(e.target.id==='guide-modal' || e.target.id==='modal-close'){closeGuide();}
});
document.addEventListener('keydown', function(e){if(e.key==='Escape') closeGuide();});
document.getElementById('burger').addEventListener('click', function(){document.getElementById('mobile-menu').classList.toggle('hidden');});

function swap(formId, okId){
 document.getElementById(formId).addEventListener('submit', function(e){
 e.preventDefault();
 this.classList.add('hidden');
 var msg=document.getElementById(okId);
 msg.textContent='This website form is not connected to a submission service yet. Your details were not sent or stored. Please email hello@decarbonly.com instead.';
 msg.classList.remove('hidden');
 });
}
swap('news-form','news-ok');
swap('contact-form','contact-ok');
swap('modal-form','modal-ok');

/* scroll progress and header shadow */
(function(){
 var bar = document.getElementById('progress'), hdr = document.getElementById('hdr'), tick = false;
 window.addEventListener('scroll', function(){
 if(tick) return;
 tick = true;
 requestAnimationFrame(function(){
  var h = document.documentElement.scrollHeight - window.innerHeight;
  bar.style.width = (h>0 ? (window.scrollY/h)*100 : 0) + '%';
  hdr.classList.toggle('scrolled', window.scrollY > 8);
  document.querySelectorAll('.page-view.active .scene-band').forEach(function(scene){
   var r = scene.getBoundingClientRect();
   if(r.bottom > -100 && r.top < window.innerHeight + 100){
    var shift = (window.innerHeight * .5 - (r.top + r.height * .5)) * .016;
    scene.style.setProperty('--scene-scroll-shift',shift.toFixed(1)+'px');
   }
  });
  tick = false;
 });
 }, {passive:true});
})();

/* ===================== HERO PRODUCT SCREEN MOTION ===================== */
(function initHeroProductMotion(){
 var wrap = document.getElementById('hero-product-window');
 var hero = document.querySelector('.home-hero-screen');
 if(!wrap || !hero || RM) return;
 var finePointer = window.matchMedia && window.matchMedia('(hover:hover) and (pointer:fine)').matches;
 var pending = false;
 if(finePointer){
  hero.addEventListener('pointermove', function(e){
   var r = hero.getBoundingClientRect();
   var nx = (e.clientX-r.left)/r.width-.5;
   var ny = (e.clientY-r.top)/r.height-.5;
   wrap.style.setProperty('--screen-tilt-x',(nx*2.3).toFixed(2)+'deg');
   wrap.style.setProperty('--screen-tilt-y',(-ny*1.6).toFixed(2)+'deg');
  });
  hero.addEventListener('pointerleave', function(){
   wrap.style.setProperty('--screen-tilt-x','0deg');
   wrap.style.setProperty('--screen-tilt-y','0deg');
  });
 }
 function updateParallax(){
  if(pending) return; pending=true;
  requestAnimationFrame(function(){
   var r=hero.getBoundingClientRect();
   var p=(window.innerHeight-r.top)/(window.innerHeight+r.height);
   var shift=(Math.max(0,Math.min(1,p))-.5)*-9;
   wrap.style.setProperty('--screen-scroll',shift.toFixed(1)+'px');
   pending=false;
  });
 }
 window.addEventListener('scroll',updateParallax,{passive:true});
 window.addEventListener('resize',updateParallax);
 updateParallax();
})();

/* ===================== INIT ===================== */
document.querySelectorAll('.count').forEach(function(el){
 if(!RM) el.textContent = (el.getAttribute('data-pre')||'') + '0' + (el.getAttribute('data-suf')||'');
});
buildNav();
renderMarquee();
renderHomeModules();
renderArch();
renderModules();
renderSolutions();
renderSpecialistServicePages();
renderSectors();
renderFrameworks();
renderResources();
renderPricing();
renderBlog();
navigateTo((location.hash || '').replace('#','') || 'home');
window.addEventListener('hashchange', function(){navigateTo((location.hash || '').replace('#','') || 'home');});
