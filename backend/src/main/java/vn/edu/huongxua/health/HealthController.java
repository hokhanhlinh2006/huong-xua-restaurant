package vn.edu.huongxua.health;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import vn.edu.huongxua.common.response.ApiResponse;

@RestController
@RequestMapping("/api/v1/health")
public class HealthController {

    @GetMapping
    public ApiResponse<HealthData> getHealth() {
        return ApiResponse.success(
                "Hệ thống đang hoạt động",
                new HealthData("UP", "huong-xua-backend"));
    }

    public record HealthData(String status, String service) {
    }
}
