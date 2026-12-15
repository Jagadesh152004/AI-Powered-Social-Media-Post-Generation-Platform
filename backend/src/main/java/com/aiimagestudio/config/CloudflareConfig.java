
package com.aiimagestudio.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpHeaders;
import org.springframework.web.reactive.function.client.WebClient;

@Configuration
public class CloudflareConfig {

    @Bean
    public WebClient cloudflareWebClient(
            @Value("${cloudflare.api-token}") String apiToken) {

        return WebClient.builder()
                .defaultHeader(
                        HttpHeaders.AUTHORIZATION,
                        "Bearer " + apiToken
                )
                .codecs(configurer ->
                        configurer.defaultCodecs()
                                .maxInMemorySize(20 * 1024 * 1024)
                )
                .build();
    }
}
