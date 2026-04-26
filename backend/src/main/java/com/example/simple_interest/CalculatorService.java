package com.example.simple_interest;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class CalculatorService {

    private final InterestCalculator calObj;

    @Autowired
    public CalculatorService(InterestCalculator calObj) {
        this.calObj = calObj;
    }

    public double calculateInterest(double principal, double rate, double time) {
        return calObj.calculate(principal, rate, time);
    }
}