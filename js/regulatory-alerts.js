/**
 * Multi-Jurisdiction Regulatory Alerts Module
 * Adds real-time regulatory warnings for cosmetic ingredients
 * Based on KB_MERGE_OUTPUT regulatory database - February 2026
 */

const RegulatoryAlerts = {
    // PFAS-related ingredients that trigger US state warnings
    pfasIngredients: [
        'ptfe', 'polytetrafluoroethylene', 'perfluoro', 'pfoa', 'pfos', 'pfas',
        'fluoropolymer', 'teflon', 'polyfluoroalkyl', 'perfluorooctanoic',
        'perfluorooctane sulfonic', 'perfluorinated'
    ],

    // US States with active PFAS bans
    pfasStates: {
        active: [
            { state: 'California', law: 'AB 2762', date: '2025-01-01', penalty: '$10,000/violation', threshold: '100 ppm TOF' },
            { state: 'Colorado', law: 'HB 1032', date: '2025-01-01', penalty: '$5,000-$10,000' },
            { state: 'Maryland', law: 'HB 341', date: '2025-01-01', note: '13 specific PFAS compounds' },
            { state: 'Minnesota', law: 'MN 116.943', date: '2025-01-01', penalty: '$10,000 minimum' },
            { state: 'Washington', law: 'HB 1202', date: '2025-01-01', penalty: '$5,000-$10,000' }
        ],
        upcoming: [
            { state: 'Maine', law: 'LD 1537', date: '2026-01-01' },
            { state: 'Vermont', law: 'S.25', date: '2026-01-01' },
            { state: 'Connecticut', law: 'HB 6122', date: '2026-01-01', note: 'Labeling required, full ban 2028' },
            { state: 'New Hampshire', law: 'HB 1649', date: '2027-01-01' },
            { state: 'Oregon', law: 'SB 546', date: '2027-01-01' },
            { state: 'Rhode Island', law: 'H 7356', date: '2027-01-01' },
            { state: 'New Jersey', law: 'S-1042', date: '2028-01-01' },
            { state: 'New Mexico', law: 'HB 71', date: '2028-01-01', penalty: '$10,000-$25,000 (highest)' },
            { state: 'Illinois', law: 'HB 2516', date: '2032-01-01' }
        ]
    },

    // 82 EU fragrance allergens requiring disclosure
    fragranceAllergens: {
        original26: [
            'amyl cinnamal', 'benzyl alcohol', 'cinnamyl alcohol', 'citral', 'eugenol',
            'hydroxycitronellal', 'isoeugenol', 'amylcinnamyl alcohol', 'benzyl salicylate',
            'cinnamal', 'coumarin', 'geraniol', 'hydroxyisohexyl 3-cyclohexene carboxaldehyde',
            'anise alcohol', 'benzyl cinnamate', 'farnesol', 'butylphenyl methylpropional',
            'linalool', 'benzyl benzoate', 'citronellol', 'hexyl cinnamal', 'limonene',
            'methyl 2-octynoate', 'alpha-isomethyl ionone', 'evernia prunastri extract',
            'evernia furfuracea extract'
        ],
        new56: [
            '6-methyl coumarin', 'santalol', 'sclareol', 'terpineol', 'vanillin',
            'alpha-terpinene', 'terpinolene', 'rose ketones', 'methyl salicylate',
            'acetyl cedrene', 'anethole', 'benzaldehyde', 'camphor', 'beta-caryophyllene',
            'carvone', 'linalyl acetate', 'menthol', 'pinene', 'lavender oil',
            'eucalyptus oil', 'peppermint oil', 'jasmine oil', 'rose oil'
        ],
        thresholds: {
            leaveOn: 0.001, // 10 ppm
            rinseOff: 0.01  // 100 ppm
        },
        deadlines: {
            newProducts: '2026-07-31',
            existingProducts: '2028-07-31'
        }
    },

    // California banned ingredients (AB 2762 + SB 312)
    californiaBanned: {
        phase1_2025: [
            'dibutyl phthalate', 'diethylhexyl phthalate', 'formaldehyde', 'methylene glycol',
            'mercury', 'isobutylparaben', 'isopropylparaben', 'paraformaldehyde',
            'm-phenylenediamine', 'o-phenylenediamine', 'quaternium-15', 'lead', 'asbestos',
            'cadmium', 'benzene', 'bha', 'butylated hydroxyanisole', 'cocamide dea',
            'diethanolamine', 'triethanolamine', 'toluene', 'styrene'
        ],
        phase2_2027: [
            'boric acid', 'sodium borate', 'hydroquinone', 'triclosan', 'triclocarban',
            'propylparaben', 'butylparaben', 'polyacrylamide', 'acrylamide', '1,4-dioxane'
        ]
    },

    // Critical upcoming deadlines
    upcomingDeadlines: [
        { date: '2026-07-31', requirement: '56 new fragrance allergens - NEW products', jurisdiction: 'EU', icon: '🇪🇺' },
        { date: '2027-10-17', requirement: 'Microplastics ban - rinse-off products', jurisdiction: 'EU', icon: '🇪🇺' },
        { date: '2028-07-31', requirement: '56 new fragrance allergens - ALL products', jurisdiction: 'EU', icon: '🇪🇺' },
        { date: '2026-04-12', requirement: 'Fragrance allergen disclosure', jurisdiction: 'Canada', icon: '🇨🇦' },
        { date: '2026-10-18', requirement: 'Halal certification mandatory for cosmetics', jurisdiction: 'Indonesia', icon: '🇮🇩' }
    ],

    // Microplastics check (simplified)
    microplasticIndicators: [
        'acrylates copolymer', 'acrylates crosspolymer', 'polyethylene', 'polypropylene',
        'polymethyl methacrylate', 'nylon-12', 'nylon-6', 'polyurethane', 'polystyrene',
        'polyester', 'pvp', 'carbomer', 'glitter'
    ],

    // China NMPA special cosmetics that require registration
    chinaSpecialCosmetics: [
        'sunscreen', 'spf', 'uva', 'uvb', 'whitening', 'brightening', 'lightening',
        'hair dye', 'hair color', 'hair perm', 'permanent wave', 'anti-hair loss'
    ],

    /**
     * Check if an ingredient is PFAS-related
     */
    isPfasRelated(ingredientName) {
        const normalized = ingredientName.toLowerCase();
        return this.pfasIngredients.some(pfas => normalized.includes(pfas));
    },

    /**
     * Check if an ingredient is a declarable fragrance allergen
     */
    isFragranceAllergen(ingredientName) {
        const normalized = ingredientName.toLowerCase();
        return this.fragranceAllergens.original26.some(a => normalized.includes(a.toLowerCase())) ||
               this.fragranceAllergens.new56.some(a => normalized.includes(a.toLowerCase()));
    },

    /**
     * Check if ingredient is California banned
     */
    isCaliforniaBanned(ingredientName) {
        const normalized = ingredientName.toLowerCase();
        const phase1 = this.californiaBanned.phase1_2025.some(b => normalized.includes(b.toLowerCase()));
        const phase2 = this.californiaBanned.phase2_2027.some(b => normalized.includes(b.toLowerCase()));
        return { phase1, phase2, banned: phase1 || phase2 };
    },

    /**
     * Check for microplastics indicators
     */
    hasMicroplasticIndicator(ingredientName) {
        const normalized = ingredientName.toLowerCase();
        return this.microplasticIndicators.some(mp => normalized.includes(mp.toLowerCase()));
    },

    /**
     * Analyze ingredients for multi-jurisdiction alerts
     */
    analyzeForAlerts(ingredients) {
        const alerts = {
            pfas: [],
            allergens: [],
            californiaBanned: [],
            microplastics: [],
            chinaSpecial: []
        };

        ingredients.forEach(ingredient => {
            const name = ingredient.name || ingredient.original || '';

            if (this.isPfasRelated(name)) {
                alerts.pfas.push(name);
            }

            if (this.isFragranceAllergen(name)) {
                alerts.allergens.push(name);
            }

            const caBan = this.isCaliforniaBanned(name);
            if (caBan.banned) {
                alerts.californiaBanned.push({
                    name,
                    phase: caBan.phase1 ? '2025' : '2027'
                });
            }

            if (this.hasMicroplasticIndicator(name)) {
                alerts.microplastics.push(name);
            }
        });

        return alerts;
    },

    /**
     * Generate regulatory alerts HTML
     */
    generateAlertsHTML(alerts) {
        let html = '';

        // PFAS Alert
        if (alerts.pfas.length > 0) {
            html += `
                <div class="bg-red-900/20 border border-red-500/30 rounded-lg p-4 mb-4">
                    <div class="flex items-start gap-3">
                        <span class="text-2xl">🚨</span>
                        <div>
                            <h4 class="font-semibold text-red-400">US State PFAS Alert</h4>
                            <p class="text-sm text-text-secondary mt-1">
                                This product may contain PFAS-related ingredients. PFAS is now banned in cosmetics in:
                            </p>
                            <div class="flex flex-wrap gap-1 mt-2">
                                ${this.pfasStates.active.map(s =>
                                    `<span class="px-2 py-0.5 text-xs rounded-full bg-red-500/20 text-red-300">${s.state}</span>`
                                ).join('')}
                            </div>
                            <p class="text-xs text-text-muted mt-2">
                                Flagged: ${alerts.pfas.join(', ')}
                            </p>
                        </div>
                    </div>
                </div>
            `;
        }

        // California Banned Alert
        if (alerts.californiaBanned.length > 0) {
            html += `
                <div class="bg-orange-900/20 border border-orange-500/30 rounded-lg p-4 mb-4">
                    <div class="flex items-start gap-3">
                        <span class="text-2xl">⚠️</span>
                        <div>
                            <h4 class="font-semibold text-orange-400">California Banned Ingredients</h4>
                            <p class="text-sm text-text-secondary mt-1">
                                These ingredients are banned in California (AB 2762 / SB 312):
                            </p>
                            <div class="flex flex-wrap gap-1 mt-2">
                                ${alerts.californiaBanned.map(b =>
                                    `<span class="px-2 py-0.5 text-xs rounded-full bg-orange-500/20 text-orange-300">${b.name} (${b.phase})</span>`
                                ).join('')}
                            </div>
                        </div>
                    </div>
                </div>
            `;
        }

        // Allergen Labeling Alert
        if (alerts.allergens.length > 0) {
            const isNew56 = alerts.allergens.some(a =>
                this.fragranceAllergens.new56.some(n => a.toLowerCase().includes(n.toLowerCase()))
            );

            html += `
                <div class="bg-yellow-900/20 border border-yellow-500/30 rounded-lg p-4 mb-4">
                    <div class="flex items-start gap-3">
                        <span class="text-2xl">📋</span>
                        <div>
                            <h4 class="font-semibold text-yellow-400">EU Allergen Labeling Required</h4>
                            <p class="text-sm text-text-secondary mt-1">
                                ${alerts.allergens.length} fragrance allergen(s) require individual labeling in EU products above thresholds (leave-on: >10ppm, rinse-off: >100ppm).
                            </p>
                            ${isNew56 ? `
                                <p class="text-xs text-yellow-500 mt-2">
                                    ⏰ Deadline: New products by July 31, 2026 | All products by July 31, 2028
                                </p>
                            ` : ''}
                        </div>
                    </div>
                </div>
            `;
        }

        // Microplastics Alert
        if (alerts.microplastics.length > 0) {
            html += `
                <div class="bg-blue-900/20 border border-blue-500/30 rounded-lg p-4 mb-4">
                    <div class="flex items-start gap-3">
                        <span class="text-2xl">🔬</span>
                        <div>
                            <h4 class="font-semibold text-blue-400">EU Microplastics Review Needed</h4>
                            <p class="text-sm text-text-secondary mt-1">
                                Contains ingredients that may fall under EU microplastics restrictions:
                            </p>
                            <ul class="text-xs text-text-muted mt-2 list-disc list-inside">
                                <li>Rinse-off products: Ban effective Oct 2027</li>
                                <li>Leave-on products: Ban effective Oct 2029</li>
                                <li>Lip/nail products: Ban effective Oct 2035</li>
                            </ul>
                        </div>
                    </div>
                </div>
            `;
        }

        // Upcoming deadlines if any alerts
        if (alerts.pfas.length > 0 || alerts.allergens.length > 0 || alerts.microplastics.length > 0) {
            html += `
                <div class="bg-dark-card border border-dark-border rounded-lg p-4">
                    <h4 class="font-semibold text-text-primary mb-3">📅 Relevant Upcoming Deadlines</h4>
                    <div class="space-y-2 text-sm">
                        ${this.upcomingDeadlines.slice(0, 3).map(d => `
                            <div class="flex justify-between items-center">
                                <span class="text-text-secondary">${d.icon} ${d.requirement}</span>
                                <span class="text-text-muted">${d.date}</span>
                            </div>
                        `).join('')}
                    </div>
                    <p class="text-xs text-text-muted mt-3">
                        <a href="#" class="text-brand-green hover:underline">View full compliance calendar →</a>
                    </p>
                </div>
            `;
        }

        return html;
    }
};

// Export for use in decode.html
if (typeof window !== 'undefined') {
    window.RegulatoryAlerts = RegulatoryAlerts;
}
