package com.healthyoil.api.oils;

public record OilHealthInfoResponse(
    String benefitTitle,
    String benefitDescription,
    String nutritionNotes,
    String usageNotes
) {
  static OilHealthInfoResponse from(OilHealthInfo info) {
    return new OilHealthInfoResponse(
        info.getBenefitTitle(),
        info.getBenefitDescription(),
        info.getNutritionNotes(),
        info.getUsageNotes()
    );
  }
}

