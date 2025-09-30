package com.luxs;

import org.springframework.boot.*;
import org.springframework.boot.autoconfigure.*;
import org.springframework.web.bind.annotation.*;
import java.util.*;

@SpringBootApplication
@RestController
public class RecApplication {

  public static void main(String[] args) { SpringApplication.run(RecApplication.class, args); }

  @GetMapping("/recommendations/{productId}")
  public List<Map<String,Object>> recs(@PathVariable int productId){
    List<Map<String,Object>> out = new ArrayList<>();
    out.add(Map.of("id", 2, "score", 0.92));
    out.add(Map.of("id", 5, "score", 0.88));
    out.add(Map.of("id", 7, "score", 0.81));
    return out;
  }
}
