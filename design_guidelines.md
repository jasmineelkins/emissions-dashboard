# Design Guidelines: Environmental Data Dashboard Platform

## Design Approach
**System-Based Approach using Material Design** - This utility-focused platform prioritizes data clarity and professional credibility. Material Design provides excellent data visualization patterns and clear hierarchical structure needed for multi-stakeholder environmental data presentation.

## Core Design Elements

### A. Color Palette
**Light Mode:**
- Primary: 200 85% 35% (Deep teal for trust and environmental connection)
- Secondary: 210 15% 25% (Charcoal for text and secondary elements)
- Success: 120 60% 45% (Green for positive metrics)
- Warning: 35 85% 55% (Orange for threshold alerts)
- Danger: 0 75% 55% (Red for safety exceedances)
- Background: 0 0% 98% (Off-white for clean data presentation)

**Dark Mode:**
- Primary: 200 75% 65% (Lighter teal maintaining accessibility)
- Secondary: 210 10% 75% (Light gray for text)
- Background: 220 15% 8% (Dark blue-gray for professional appearance)

### B. Typography
- **Primary:** Inter (via Google Fonts CDN)
- **Data/Monospace:** JetBrains Mono for numerical displays
- Hierarchy: Bold headings (font-weight-700), regular body (font-weight-400), light captions (font-weight-300)

### C. Layout System
**Tailwind Spacing:** Primary units of 4, 6, 8, 12, 16 for consistent rhythm
- Container max-width: 7xl for landing, full for dashboards
- Grid system: 12-column responsive grid
- Card-based layout for data modules

### D. Component Library
**Landing Page:**
- Large hero section with environmental imagery backdrop
- Three prominent user-type cards with distinct iconography
- Clean navigation with platform branding
- Subtle gradient overlays on hero imagery

**Dashboard Components:**
- Data cards with metric displays and trend indicators
- Interactive charts using Chart.js integration
- Alert banners for threshold exceedances
- Comparison tables with clear visual hierarchy
- Progress indicators and savings calculators
- Map visualizations for geographic data

**Navigation:**
- Persistent header with user type indicator
- Breadcrumb navigation within dashboards
- Quick-switch between user types

### E. Visual Treatments
**Gradients:** Subtle teal to blue gradients (200 85% 35% to 220 80% 45%) for hero backgrounds and accent elements
**Data Visualization:** Consistent color coding across all dashboards - green for positive trends, orange for warnings, red for alerts
**Cards:** Subtle shadows and rounded corners for content organization
**Interactive Elements:** Smooth transitions (200ms) for hover states and data updates

## User-Specific Design Considerations

**School Officials:** Dashboard emphasizes alerts and actionable data with prominent warning indicators and cost savings highlights
**Public Users:** Simplified infographic-style presentations with relatable comparisons and easy-to-understand progress metrics
**Policymakers:** Executive summary style with high-level aggregate views and clear ROI presentations

## Images
**Hero Image:** Large environmental image showing clean air/school environment with subtle overlay for text readability. Buttons on hero should have blurred backgrounds.
**Dashboard Icons:** Simple line icons for different data categories (air quality, transportation, health impacts)
**Infographic Elements:** Simple illustrations for public user health impact translations

The design prioritizes data clarity while maintaining environmental relevance through thoughtful color choices and imagery.