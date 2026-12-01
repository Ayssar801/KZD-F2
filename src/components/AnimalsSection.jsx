import { useEffect, useState } from 'react';

const gardenAnimalNames = [
  'European hedgehog',
  'red fox',
  'European rabbit',
  'red squirrel',
  'European robin',
  'house sparrow',
  'common frog',
  'honey bee',
];

function AnimalsSection() {
  const apiKey = import.meta.env.VITE_API_NINJAS_KEY;
  const [animals, setAnimals] = useState([]);
  const [loading, setLoading] = useState(Boolean(apiKey));
  const [errorMessage, setErrorMessage] = useState(
    apiKey ? '' : 'Voeg VITE_API_NINJAS_KEY toe aan .env.local om dieren op te halen.',
  );

  useEffect(() => {
    if (!apiKey) {
      return undefined;
    }

    const controller = new AbortController();
    const fetchAnimals = async () => {
      try {
        const results = await Promise.all(gardenAnimalNames.map(async name => {
          const response = await fetch(
            `https://api.api-ninjas.com/v1/animals?name=${encodeURIComponent(name)}`,
            {
              headers: { 'X-Api-Key': apiKey },
              signal: controller.signal,
            },
          );
          if (!response.ok) {
            throw new Error(`Request failed: ${response.status}`);
          }

          const matches = await response.json();
          if (!matches.length) {
            throw new Error(`Geen dier gevonden voor: ${name}`);
          }
          return matches[0];
        }));

        setAnimals(results);
      } catch (error) {
        if (error.name !== 'AbortError') {
          console.error('Fout bij ophalen van dieren:', error);
          setErrorMessage('De dieren konden niet worden opgehaald. Controleer je API-sleutel en probeer opnieuw.');
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchAnimals();
    return () => controller.abort();
  }, [apiKey]);

  return (
    <section className="animals-section page-width" id="animals" aria-labelledby="animals-title">
      <h2 id="animals-title">Dieren in de tuin</h2>
      <p className="animals-intro">Ontdek acht dieren die je in een tuin kunt tegenkomen.</p>
      {loading && <p role="status">Dieren worden opgehaald...</p>}
      {errorMessage && <p className="animals-message" role="alert">{errorMessage}</p>}
      {animals.length > 0 && (
        <div className="animal-grid">
          {animals.map(animal => (
            <article className="animal-card" key={animal.taxonomy.scientific_name}>
              <h3>{animal.name}</h3>
              <p className="animal-scientific-name">{animal.taxonomy.scientific_name}</p>
              <p><strong>Leefgebied:</strong> {animal.characteristics.habitat || 'Onbekend'}</p>
              <p><strong>Locatie:</strong> {animal.locations.slice(0, 3).join(', ') || 'Onbekend'}</p>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default AnimalsSection;
