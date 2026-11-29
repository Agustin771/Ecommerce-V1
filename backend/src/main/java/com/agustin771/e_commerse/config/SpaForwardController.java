package com.agustin771.e_commerse.config;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class SpaForwardController {

    @GetMapping({
            "/compra/**",
            "/carrito",
            "/login",
            "/registro",
            "/verificar-email",
            "/recuperar-password",
            "/restablecer-password",
            "/admin",
            "/admin/**",
            "/productos/**",
            "/producto/**"
    })
    public String forwardKnown() {
        return "forward:/index.html";
    }
    @GetMapping("/{path:[^\\.]+}")
    public String forwardUnknown() {
        return "forward:/index.html";
    }
}