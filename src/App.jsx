import { useState } from 'react';

// Sample data for real estate properties
const initialProperties = [
  {
    id: 1,
    title: 'Modern Downtown Apartment',
    price: '$2,500/month',
    type: 'Apartment',
    location: 'New York, NY',
    description: 'A stylish and modern apartment located in the heart of the city with great views.',
    imageUrl: 'https://placehold.co/600x400/22c55e/ffffff?text=Apartment',
    mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d12099.973418721752!2d-74.00427357375225!3d40.71078712211911!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259837a7b822d%3A0x7d6a4c2817f5492!2sLower%20Manhattan%2C%20New%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2sin!4v1717081702581!5m2!1sen!2sin',
  },
  {
    id: 2,
    title: 'Cozy Suburban Home',
    price: '$450,000',
    type: 'House',
    location: 'Austin, TX',
    description: 'A beautiful family home in a quiet suburban neighborhood. Perfect for a growing family.',
    imageUrl: 'https://placehold.co/600x400/ef4444/ffffff?text=House',
    mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d27571.306023774844!2d-97.77196659753736!3d30.29743603417758!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8644b584d9f67645%3A0x1d4d6232230113f3!2sCentral%20Austin%2C%20Austin%2C%20TX%2C%20USA!5e0!3m2!1sen!2sin!4v1717081977717!5m2!1sen!2sin',
  },
  {
    id: 3,
    title: 'Luxury Villa with Pool',
    price: '$1,200,000',
    type: 'Villa',
    location: 'Miami, FL',
    description: 'An elegant villa with a private pool and stunning ocean views. A true paradise.',
    imageUrl: 'https://placehold.co/600x400/3b82f6/ffffff?text=Villa',
    mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d114979.61057416954!2d-80.2917719946283!3d25.79065099395251!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88d9b0a20ec8c111%3A0xff96f271ddad4f6!2sMiami%2C%20FL%2C%20USA!5e0!3m2!1sen!2sin!4v1717082163919!5m2!1sen!2sin',
  },
  {
    id: 4,
    title: 'Spacious Family Condominium',
    price: '$550,000',
    type: 'Condo',
    location: 'Chicago, IL',
    description: 'A spacious condo with modern amenities and a great view of the city skyline.',
    imageUrl: 'https://placehold.co/600x400/8b5cf6/ffffff?text=Condo',
    mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d11883.000000000001!2d-87.623177!3d41.881832!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x880e2cb102422e1b%3A0x6a26771d50c18251!2sThe%20Loop%2C%20Chicago%2C%20IL%2C%20USA!5e0!3m2!1sen!2sin!4v1717082362089!5m2!1sen!2sin',
  },
];

// Main App component
export default function App() {
  const [properties, SetProperties] = useState(initialProperties);
  const [filters, setFilters] = useState({ type: 'All', search: '' });
  const [selectedProperty, setSelectedProperty] = useState(null);

  // Handle filter changes
  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prevFilters => ({ ...prevFilters, [name]: value }));
  };

  // Filter properties based on the current state
  const filteredProperties = properties.filter(property => {
    const matchesType = filters.type === 'All' || property.type === filters.type;
    const matchesSearch = property.title.toLowerCase().includes(filters.search.toLowerCase()) ||
                          property.location.toLowerCase().includes(filters.search.toLowerCase());
    return matchesType && matchesSearch;
  });

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1 style={styles.title}>Real Estate Listings</h1>
      </header>

      <main style={styles.main}>
        {/* Filters and search section */}
        <section style={styles.filtersSection}>
          <div style={styles.filterGroup}>
            <label htmlFor="property-type" style={styles.label}>Property Type:</label>
            <select
              id="property-type"
              name="type"
              value={filters.type}
              onChange={handleFilterChange}
              style={styles.select}
            >
              <option value="All">All</option>
              <option value="Apartment">Apartment</option>
              <option value="House">House</option>
              <option value="Villa">Villa</option>
              <option value="Condo">Condo</option>
            </select>
          </div>
          <div style={styles.filterGroup}>
            <label htmlFor="search" style={styles.label}>Search:</label>
            <input
              type="text"
              id="search"
              name="search"
              placeholder="Search by title or location..."
              value={filters.search}
              onChange={handleFilterChange}
              style={styles.input}
            />
          </div>
        </section>

        <section style={styles.contentSection}>
          {/* Property listings gallery */}
          <div style={styles.listingsGrid}>
            {filteredProperties.length > 0 ? (
              filteredProperties.map(property => (
                <PropertyCard
                  key={property.id}
                  property={property}
                  onSelect={() => setSelectedProperty(property)}
                  isSelected={selectedProperty && selectedProperty.id === property.id}
                />
              ))
            ) : (
              <p style={styles.noResults}>No properties found matching your criteria.</p>
            )}
          </div>

          {/* Location map view */}
          <div style={styles.mapContainer}>
            {selectedProperty ? (
              <MapSection property={selectedProperty} />
            ) : (
              <div style={styles.mapPlaceholder}>
                <p>Click on a property to view its location on the map.</p>
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

// Component to display a single property card
function PropertyCard({ property, onSelect, isSelected }) {
  return (
    <div
      style={{
        ...styles.card,
        ...(isSelected ? styles.cardSelected : {}),
      }}
      onClick={onSelect}
    >
      <img
        src={property.imageUrl}
        alt={property.title}
        style={styles.cardImage}
      />
      <div style={styles.cardContent}>
        <h3 style={styles.cardTitle}>{property.title}</h3>
        <p style={styles.cardLocation}>{property.location}</p>
        <p style={styles.cardPrice}>{property.price}</p>
        <p style={styles.cardDescription}>{property.description}</p>
      </div>
    </div>
  );
}

// Component to display the map
function MapSection({ property }) {
  return (
    <div style={styles.mapSection}>
      <h2 style={styles.mapTitle}>Location: {property.location}</h2>
      <iframe
        src={property.mapUrl}
        style={styles.mapIframe}
        allowFullScreen=""
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      ></iframe>
    </div>
  );
}

// Inline CSS styles
const styles = {
  container: {
    fontFamily: 'sans-serif',
    backgroundColor: '#f8fafc',
    minHeight: '100vh',
    color: '#334155',
  },
  header: {
    backgroundColor: '#1e3a8a',
    color: '#e2e8f0',
    padding: '2rem',
    textAlign: 'center',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
  },
  title: {
    margin: 0,
    fontSize: '2.5rem',
  },
  main: {
    padding: '2rem',
  },
  filtersSection: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '1rem',
    marginBottom: '2rem',
    backgroundColor: '#fff',
    padding: '1.5rem',
    borderRadius: '8px',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
  },
  filterGroup: {
    display: 'flex',
    flexDirection: 'column',
    flex: 1,
    minWidth: '200px',
  },
  label: {
    marginBottom: '0.5rem',
    fontWeight: '600',
    color: '#475569',
  },
  select: {
    padding: '0.75rem',
    borderRadius: '6px',
    border: '1px solid #cbd5e1',
    backgroundColor: '#f1f5f9',
    fontSize: '1rem',
  },
  input: {
    padding: '0.75rem',
    borderRadius: '6px',
    border: '1px solid #cbd5e1',
    fontSize: '1rem',
  },
  contentSection: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2rem',
  },
  listingsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
    gap: '1.5rem',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: '12px',
    overflow: 'hidden',
    boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
    transition: 'transform 0.2s, box-shadow 0.2s',
    cursor: 'pointer',
    border: '2px solid transparent',
    '&:hover': {
      transform: 'translateY(-5px)',
      boxShadow: '0 8px 12px rgba(0,0,0,0.15)',
    },
  },
  cardSelected: {
    borderColor: '#4f46e5',
  },
  cardImage: {
    width: '100%',
    height: '200px',
    objectFit: 'cover',
  },
  cardContent: {
    padding: '1.5rem',
  },
  cardTitle: {
    fontSize: '1.5rem',
    margin: '0 0 0.5rem 0',
  },
  cardLocation: {
    fontSize: '1rem',
    color: '#64748b',
    margin: '0 0 0.5rem 0',
  },
  cardPrice: {
    fontSize: '1.25rem',
    fontWeight: 'bold',
    color: '#0f766e',
    margin: '0 0 1rem 0',
  },
  cardDescription: {
    fontSize: '0.875rem',
    color: '#64748b',
    margin: 0,
  },
  noResults: {
    gridColumn: '1 / -1',
    textAlign: 'center',
    fontSize: '1.2rem',
    color: '#64748b',
  },
  mapContainer: {
    backgroundColor: '#fff',
    borderRadius: '12px',
    boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
    overflow: 'hidden',
    display: 'flex',
    flexDirection: 'column',
  },
  mapSection: {
    width: '100%',
    height: '400px',
  },
  mapTitle: {
    fontSize: '1.5rem',
    padding: '1rem',
    borderBottom: '1px solid #e2e8f0',
    margin: 0,
    backgroundColor: '#f1f5f9',
  },
  mapIframe: {
    width: '100%',
    height: '100%',
    border: 'none',
  },
  mapPlaceholder: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '400px',
    color: '#94a3b8',
    fontSize: '1.2rem',
  },
};

// Responsive styles
// Note: While this is not a full-fledged CSS media query,
// it is a common simple technique for inline styles in React
// to apply basic responsiveness.
Object.assign(styles, {
  '@media (min-width: 768px)': {
    contentSection: {
      flexDirection: 'row',
    },
    listingsGrid: {
      flex: 2,
    },
    mapContainer: {
      flex: 1,
      minHeight: '600px',
    },
    mapSection: {
      height: '100%',
    },
    mapPlaceholder: {
      height: '100%',
    },
  }
});