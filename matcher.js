/* Shared matching: ranks every ideology against a result. Used by the results page and the result history,
   so both show the same closest match. */
function rankIdeologies(results) {
    const answeredCount = categories.filter(c => results[c]).length;
    const dimensionWeights = {
        philosophical_values: 1.2,
        ethical_values: 1.2,
        praxis_ideologies: 1.2
    };

    function valuesFor(requirement) {
        return Array.isArray(requirement) ? requirement : [requirement];
    }

    function categoryMatch(category, allowed, userVal) {
        if (allowed.includes(userVal)) return { points: 1, exact: true, incompatible: false };

        const groups = subCategories[category] || {};
        const userGroup = Object.keys(groups).find(group => groups[group].includes(userVal));
        if (!userGroup) return { points: 0, exact: false, incompatible: false };

        const sharesSubCategory = allowed.some(value => {
            const valueGroup = Object.keys(groups).find(group => groups[group].includes(value));
            return valueGroup && valueGroup === userGroup;
        });

        const allowedGroups = allowed.map(value =>
            Object.keys(groups).find(group => groups[group].includes(value))
        ).filter(Boolean);

        const incompatible = allowedGroups.length > 0 && allowedGroups.every(reqGroup => {
            const userIncompat = incompatibleSubCategories[userGroup] || [];
            const reqIncompat = incompatibleSubCategories[reqGroup] || [];
            return userIncompat.includes(reqGroup) || reqIncompat.includes(userGroup);
        });

        return {
            points: sharesSubCategory ? 0.35 : 0,
            exact: false,
            incompatible
        };
    }

    const scoredLabels = Object.entries(ideologies).map(([name, requirements]) => {
        let weightedPoints = 0;
        let availableWeight = 0;
        let identicalCount = 0;
        let broaderCount = 0;
        let matchedCount = 0;
        const matchedDimensions = new Set();
        let incompatible = false;

        for (const [category, requirement] of Object.entries(requirements)) {
            if (!categories.includes(category) || !results[category]) continue;

            const weight = dimensionWeights[category] || 1;
            const allowed = valuesFor(requirement);
            const match = categoryMatch(category, allowed, results[category]);
            availableWeight += weight;

            if (match.incompatible) incompatible = true;
            if (match.points > 0) {
                weightedPoints += match.points * weight;
                matchedCount++;
                if (match.exact) identicalCount++;
                else broaderCount++;
                if (dimensionWeights[category]) matchedDimensions.add(category);
            }
        }

        const isBlackSheep = blackSheepIdeologies.has(name);
        const basePercentage = availableWeight > 0
            ? (weightedPoints / availableWeight) * 100
            : 0;

        // A small cross-dimensional bonus rewards coherent matches spanning
        // philosophy, ethics, and praxis without letting them dominate.
        const dimensionBonus = matchedDimensions.size * 3;
        const rarityAdjusted = isBlackSheep
            ? Math.max(0, (basePercentage + dimensionBonus - 18) * 0.72)
            : Math.min(100, basePercentage + dimensionBonus);

        const isFullMatch = answeredCount === categories.length && !incompatible &&
            Object.entries(requirements).every(([category, requirement]) =>
                !results[category] || valuesFor(requirement).includes(results[category])
            );

        return {
            label: name,
            score: incompatible ? 0 : rarityAdjusted,
            matchPercentage: Math.round(incompatible ? 0 : rarityAdjusted),
            identicalCount,
            broaderCount,
            matchedCount,
            matchedDimensions: matchedDimensions.size,
            totalRequired: Object.keys(requirements).length,
            isFullMatch: isFullMatch && matchedCount >= 2,
            isBlackSheep
        };
    }).filter(item => item.matchedCount >= 2 && item.score > 0)
      .sort((a, b) => {
          if (b.matchPercentage !== a.matchPercentage) return b.matchPercentage - a.matchPercentage;
          if (b.matchedDimensions !== a.matchedDimensions) return b.matchedDimensions - a.matchedDimensions;
          if (b.identicalCount !== a.identicalCount) return b.identicalCount - a.identicalCount;
          return b.matchedCount - a.matchedCount;
      });

    return scoredLabels;
}
