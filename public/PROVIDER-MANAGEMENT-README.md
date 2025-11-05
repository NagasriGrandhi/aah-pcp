# Provider Management UI - Vanilla JavaScript

A pure vanilla JavaScript and HTML provider management interface that can be embedded in Spring Boot applications.

## Features

✅ Search providers by First Name, Last Name, or NPI
✅ View members table for each provider
✅ Reassign members to different providers
✅ Modal-based reassignment workflow
✅ Responsive design
✅ No external dependencies (pure vanilla JS)

## Files

- `provider-management.html` - Single HTML file with embedded CSS and JavaScript

## Spring Boot Integration

### Option 1: Simple Integration (Recommended)

1. Place `provider-management.html` in your Spring Boot static folder:
   ```
   src/main/resources/static/provider-management.html
   ```

2. Access the UI at:
   ```
   http://localhost:8080/provider-management.html
   ```

### Option 2: Embed in Existing HTML Page

You can extract and embed sections of the HTML file into your existing pages:

1. Copy the `<style>` tag content to your CSS file
2. Copy the `<script>` tag content to your JavaScript file
3. Copy the HTML markup to your page
4. Update API endpoints as needed

### Option 3: Spring Boot Controller Integration

Create a Spring Boot controller to serve the HTML:

```java
@Controller
@RequestMapping("/provider-management")
public class ProviderManagementController {
    
    @GetMapping
    public String providerManagement() {
        return "forward:/provider-management.html";
    }
}
```

## API Integration

The UI currently uses mock data. To integrate with your Spring Boot backend:

1. Update the API endpoints in the JavaScript:

```javascript
// Replace mock data calls with actual API calls
async function handleSearch() {
    const response = await fetch('/api/providers/search?firstName=...&lastName=...&npi=...');
    const data = await response.json();
    // Update UI with data
}

async function handleConfirmReassignment() {
    const response = await fetch('/api/providers/reassign', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            memberId: state.selectedMember.id,
            fromProviderId: state.selectedProviderId,
            toProviderId: state.selectedTargetProvider.id,
            reason: reason
        })
    });
    // Handle response
}
```

2. Define your Spring Boot API endpoints:

```java
@RestController
@RequestMapping("/api/providers")
public class ProviderController {
    
    @GetMapping
    public List<Provider> getAllProviders() {
        // Return all providers
    }
    
    @GetMapping("/search")
    public List<Provider> searchProviders(
        @RequestParam(required = false) String firstName,
        @RequestParam(required = false) String lastName,
        @RequestParam(required = false) String npi
    ) {
        // Search providers
    }
    
    @GetMapping("/{providerId}/members")
    public List<Member> getProviderMembers(@PathVariable String providerId) {
        // Return members for provider
    }
    
    @PostMapping("/reassign")
    public ResponseEntity<?> reassignMember(@RequestBody ReassignmentRequest request) {
        // Handle member reassignment
    }
}
```

## Customization

### Styling

The UI uses inline CSS with a professional color scheme. To customize:

1. Change primary color (blue): `#3b82f6`
2. Change accent color (orange): `#f97316`
3. Update font family in `body` styles
4. Modify spacing and sizes in CSS

### Mock Data

To use your own data structure, update the `mockProviders` and `mockMembers` objects in the `<script>` section:

```javascript
const mockProviders = [
    {
        id: "1",
        name: "Dr. Name",
        specialty: "Specialty",
        location: "City, State",
        npi: "1234567890",
        memberCount: 10
    }
];

const mockMembers = {
    "1": [
        {
            id: "m1",
            memberId: "M-123456",
            name: "Member Name",
            status: "Active", // or "Pending", "Inactive"
            providerId: "1"
        }
    ]
};
```

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (responsive design)

## Performance Notes

- Single file load (no additional requests for CSS/JS)
- Minimal memory footprint
- Fast startup time
- Suitable for Spring Boot embedded servers

## Security Considerations

1. **CORS**: If serving from a different domain, configure Spring Boot CORS:
```java
@Configuration
public class CorsConfig implements WebMvcConfigurer {
    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/api/**")
            .allowedOrigins("*")
            .allowedMethods("GET", "POST");
    }
}
```

2. **Input Validation**: Always validate input on the server side
3. **Authentication**: Add authentication headers if needed:
```javascript
fetch(url, {
    headers: {
        'Authorization': 'Bearer ' + token
    }
});
```

## Troubleshooting

### Modal not appearing
- Check browser console for JavaScript errors
- Ensure modal CSS classes are not conflicting

### Search not working
- Verify API endpoint is accessible
- Check network tab in browser dev tools
- Ensure data format matches expected structure

### Styling issues
- Clear browser cache (Ctrl+Shift+Delete)
- Check for CSS name conflicts with existing stylesheets
- Use CSS specificity if needed (add `!important`)

## Support

For issues or questions, check the mock data structure and ensure your API endpoints return compatible data formats.
