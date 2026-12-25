/* Atlas axis scores. Economics (across): -1 = collective or state-led, +1 = market-led.
   Authority and social control (up and down): -1 = open or liberal, +1 = authoritarian.
   These are judgements about each value's meaning; change them here. Values not listed do not move a position. */
const ATLAS_X = {
    social_market: 0.2, rhine_capitalism: 0.4, paternalistic_capitalism: 0.5, social_solidarity_economy: -0.6,
    ordnungspolitik: 0.6, residualism: 0.7, basic_income_capitalism: 0.4, laissez_faire: 1.0, state_capitalism: 0.3,
    state_socialism: -1.0, dirigisme: -0.2, keynesianism: 0.1, third_way: 0.3, neo_corporatism: 0.2, corporatism: 0.0,
    social_corporatism: 0.0, yellow_socialism: -0.6, mutualism: -0.7, guild_socialism: -0.7, syndicalism: -0.9,
    market_socialism: -0.5, free_socialism: -0.9, communization: -1.0, utopian_socialism: -0.8, mutual_distributism: -0.6,
    social_distributism: -0.4, agrarian_socialism: -0.7, distributism: -0.3, feudalism: 0.0, cameralism: -0.2,
    free_market_distributism: 0.8, parecon: -0.8, corporatocracy: 0.5, proprietary_corporatism: -0.2,
    cybernetic_socialism: -0.9, ghent_system: -0.5, islamic_economics: -0.1, gift_economy: -0.7, energy_accounting: -0.6,
    stakeholder_capitalism: 0.3, developmentalism: -0.3, kleptocracy: 0.2, plutocracy: 0.7,
    technofeudalism: 0.6, hyperconsumerism: 0.8,
    Voluntaryism: 0.9, lvt: -0.2, mixed_lvt: -0.1, tariff_funding: -0.2, fair_tax: 0.1, flat_taxation: 0.6,
    Progressive_Taxation: -0.5, Confiscatory_Taxation: -0.9, collective_distribution: -1.0, regressive_taxation: 0.5,
    state_enterprise_revenue: -0.6, wealth_tax: -0.4, ubi_dividend: -0.2, sovereign_wealth_fund: -0.4, tripartite_taxation: -0.1
};
const ATLAS_Y = {
    theocracy: 0.9, absolute: 1.0, religious_authoritarianism: 0.9, autocracy: 1.0, anarchism: -1.0, partocracy: 0.8,
    parliamentary_democracy: -0.6, presidential_democracy: -0.4, semi_presidential_democracy: -0.4, referendum_democracy: -0.5,
    councilism: -0.7, communalism: -0.8, digital_democracy: -0.6, constitutional: -0.6, minarchism: -0.8, meritocracy: 0.2,
    technocracy: 0.4, stratocracy: 0.7, aristocracy: 0.5, anarcho_monarchism: 0.4, neocameralism: 0.8, syndicracy: 0.1,
    demarchy: -0.5, polycentrism: -0.7, oligarchy: 0.6, semi_constitutional: 0.3, ochlocracy: 0.0, epistocracy: 0.3,
    kritarchy: 0.1, elective_monarchy: 0.4, participatory_democracy: -0.8, kakistocracy: 0.5, gerontocracy: 0.4,
    elective_dictatorship: 0.8, civil_libertarianism: -1.0, permissivism: -0.9, civic_paternalism: 0.4, legal_moralism: 0.6,
    securitism: 0.8, disciplinarianism: 0.8, regimentalism: 0.9, totalism: 1.0, retributivism: 0.6, reputationalism: 0.5,
    rehabilitationism: -0.3, harm_reduction: -0.6, zero_tolerance: 0.8, managerialism: 0.5, natural_hierarchy: 0.9,
    corporate_order: 0.4
};
/* Placements that override the average of values. Use these for ideologies whose values pull in different directions.
   x: -1 = collective or state-led, +1 = market-led.  y: -1 = open or liberal, +1 = authoritarian. */
const ATLAS_OVERRIDE = {
    'Marxism': [-0.9, -0.2], 'Leninism': [-1.0, 0.9], 'Stalinism': [-1.0, 1.0], 'Mao Zedong Thought': [-1.0, 1.0],
    'Trotskyism': [-0.9, 0.1], 'Council Communism': [-0.8, -0.8], 'Social Democracy': [-0.2, -0.6],
    'Democratic Socialism': [-0.6, -0.8], 'Fabian Socialism': [-0.4, -0.5],
    'Italian Fascism': [0.0, 0.95], 'National-Socialism': [0.1, 1.0], 'Falangism': [0.1, 0.9],
    'Anarcho-Communism': [-0.9, -1.0], 'Anarcho-Capitalism': [1.0, -0.9],
    'Thatcherism': [0.8, 0.4], 'Reaganism': [0.8, 0.4], 'Gaullism': [0.2, 0.5],
    'Chavismo': [-0.7, 0.8], 'Peronism': [-0.3, 0.6], 'Putinism': [-0.2, 0.9]
};

/* Beyond the lines: these are placed outside the frame, not on it. */
const ATLAS_BEYOND = /fascis|falang|franco|salazar|legion|pinochet|nazi|national-socialism|ingsoc/i;
