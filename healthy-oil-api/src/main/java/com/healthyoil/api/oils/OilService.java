package com.healthyoil.api.oils;

import java.util.List;
import org.springframework.stereotype.Service;

@Service
public class OilService {

  private final OilRepository oils;

  public OilService(OilRepository oils) {
    this.oils = oils;
  }

  public List<OilResponse> listActiveOils() {
    return oils.findByActiveTrueOrderByNameAsc().stream()
        .map(OilResponse::from)
        .toList();
  }

  public OilResponse findBySlug(String slug) {
    Oil oil = oils.findBySlugAndActiveTrue(slug)
        .orElseThrow(() -> new IllegalArgumentException("Oil product was not found"));
    return OilResponse.from(oil);
  }
}

