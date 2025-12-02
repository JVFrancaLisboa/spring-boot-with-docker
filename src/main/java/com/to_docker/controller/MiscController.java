package com.to_docker.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class MiscController {

    @GetMapping("/")
    public String home(){
       return "home";
    }

    @GetMapping("/adc")
    public String getAdc(){
        return "adc";
    }
}
