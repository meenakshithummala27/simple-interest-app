package com.example.simple_interest;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class CalculatorController {

    private final CalculatorService calService;

    @Autowired
    public CalculatorController(CalculatorService calService) {
        this.calService = calService;
    }

    @GetMapping("/si")
    public String simpleInterest(
            @RequestParam double principal,
            @RequestParam double rate,
            @RequestParam double time) {

        double result = calService.calculateInterest(principal, rate, time);

        // return result as a string so browser can show it
        return "Simple Interest = " + result;
    }
}