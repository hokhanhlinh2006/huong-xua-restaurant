package vn.edu.huongxua.health;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import java.time.OffsetDateTime;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.boot.webmvc.test.autoconfigure.WebMvcTest;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;

@WebMvcTest
@AutoConfigureMockMvc(addFilters = false)
class HealthApiTest {

    @Autowired
    private MockMvc mockMvc;

    @Test
    void getHealthReturnsHttpOk() throws Exception {
        mockMvc.perform(get("/api/v1/health"))
                .andExpect(status().isOk());
    }

    @Test
    void getHealthReturnsSuccess() throws Exception {
        mockMvc.perform(get("/api/v1/health"))
                .andExpect(jsonPath("$.success").value(true));
    }

    @Test
    void getHealthReturnsVietnameseMessage() throws Exception {
        mockMvc.perform(get("/api/v1/health"))
                .andExpect(jsonPath("$.message").value("Hệ thống đang hoạt động"));
    }

    @Test
    void getHealthReturnsUpStatus() throws Exception {
        mockMvc.perform(get("/api/v1/health"))
                .andExpect(jsonPath("$.data.status").value("UP"));
    }

    @Test
    void getHealthReturnsServiceName() throws Exception {
        mockMvc.perform(get("/api/v1/health"))
                .andExpect(jsonPath("$.data.service").value("huong-xua-backend"));
    }

    @Test
    void getHealthReturnsIso8601Timestamp() throws Exception {
        MvcResult result = mockMvc.perform(get("/api/v1/health"))
                .andExpect(status().isOk())
                .andReturn();

        String timestamp = com.jayway.jsonpath.JsonPath.read(
                result.getResponse().getContentAsString(), "$.timestamp");

        assertThat(OffsetDateTime.parse(timestamp)).isNotNull();
    }

    @Test
    void getHealthReturnsJsonContentType() throws Exception {
        mockMvc.perform(get("/api/v1/health"))
                .andExpect(content().contentTypeCompatibleWith("application/json"));
    }

    @Test
    void missingEndpointReturnsConsistentErrorResponse() throws Exception {
        mockMvc.perform(get("/api/v1/unknown"))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.success").value(false))
                .andExpect(jsonPath("$.message").value("Không tìm thấy tài nguyên"));
    }
}
