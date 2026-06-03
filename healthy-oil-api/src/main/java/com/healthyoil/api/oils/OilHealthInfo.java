package com.healthyoil.api.oils;

import com.healthyoil.api.common.BaseEntity;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

@Entity
@Table(name = "oil_health_infos")
public class OilHealthInfo extends BaseEntity {

  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "oil_id", nullable = false)
  private Oil oil;

  @Column(nullable = false)
  private String benefitTitle;

  @Column(nullable = false, length = 1000)
  private String benefitDescription;

  @Column(length = 1000)
  private String nutritionNotes;

  @Column(length = 1000)
  private String usageNotes;

  public Oil getOil() {
    return oil;
  }

  public void setOil(Oil oil) {
    this.oil = oil;
  }

  public String getBenefitTitle() {
    return benefitTitle;
  }

  public void setBenefitTitle(String benefitTitle) {
    this.benefitTitle = benefitTitle;
  }

  public String getBenefitDescription() {
    return benefitDescription;
  }

  public void setBenefitDescription(String benefitDescription) {
    this.benefitDescription = benefitDescription;
  }

  public String getNutritionNotes() {
    return nutritionNotes;
  }

  public void setNutritionNotes(String nutritionNotes) {
    this.nutritionNotes = nutritionNotes;
  }

  public String getUsageNotes() {
    return usageNotes;
  }

  public void setUsageNotes(String usageNotes) {
    this.usageNotes = usageNotes;
  }
}

