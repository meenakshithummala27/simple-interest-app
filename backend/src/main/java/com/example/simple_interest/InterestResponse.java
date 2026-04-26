package com.example.simple_interest;

public class InterestResponse {

    private double principal;
    private double rate;
    private double time;
    private double interest;

    public InterestResponse(double principal, double rate, double time, double interest) {
        this.principal = principal;
        this.rate = rate;
        this.time = time;
        this.interest = interest;
    }

    public double getPrincipal() {
        return principal;
    }

    public double getRate() {
        return rate;
    }

    public double getTime() {
        return time;
    }

    public double getInterest() {
        return interest;
    }
}