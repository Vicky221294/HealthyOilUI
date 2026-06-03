package com.healthyoil.api.oils;

import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/oils")
public class OilController {

  private final OilService oilService;

  public OilController(OilService oilService) {
    this.oilService = oilService;
  }

  @GetMapping
  List<OilResponse> list() {
    return oilService.listActiveOils();
  }

  @GetMapping("/{slug}")
  OilResponse detail(@PathVariable String slug) {
    return oilService.findBySlug(slug);
  }
}

