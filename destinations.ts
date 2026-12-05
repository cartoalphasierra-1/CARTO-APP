export type Destination = {
  id: string
  name: string
  region: string
  tagline: string
  category: string
  budget: number
  days: number
  activities: string[]
  places: string[]
  image: string
  coordinates: [number, number]
}

// Budgets, activités et suggestions fictifs : exemples non contractuels.
export const destinations: Destination[] = [
  { id: 'annecy', name: 'Annecy', region: 'Auvergne-Rhône-Alpes', tagline: 'Lac, montagnes & douceur de vivre', category: 'Nature', budget: 120, days: 3, activities: ['Balade au bord du lac', 'Vélo & nature', 'Vieille ville', 'Sports nautiques'], places: ['Palais de l’Île', 'Jardins de l’Europe', 'Pont des Amours'], image: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=1000&q=85', coordinates: [45.8992, 6.1294] },
  { id: 'colmar', name: 'Colmar', region: 'Grand Est', tagline: 'Maisons à colombages & art de vivre', category: 'Culture', budget: 95, days: 2, activities: ['Petite Venise', 'Dégustation locale', 'Musées', 'Balade à pied'], places: ['Petite Venise', 'Maison des Têtes', 'Musée Unterlinden'], image: 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=1000&q=85', coordinates: [48.0794, 7.3585] },
  { id: 'biarritz', name: 'Biarritz', region: 'Nouvelle-Aquitaine', tagline: 'L’océan, le surf & l’élégance basque', category: 'Bord de mer', budget: 145, days: 4, activities: ['Surf', 'Plages', 'Marché des Halles', 'Promenade côtière'], places: ['Rocher de la Vierge', 'Grande Plage', 'Phare de Biarritz'], image: 'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1000&q=85', coordinates: [43.4832, -1.5586] },
  { id: 'avignon', name: 'Avignon', region: 'Provence-Alpes-Côte d’Azur', tagline: 'Patrimoine, soleil & ruelles provençales', category: 'Patrimoine', budget: 110, days: 3, activities: ['Visite historique', 'Marché provençal', 'Spectacles', 'Balade en centre-ville'], places: ['Palais des Papes', 'Pont Saint-Bénézet', 'Place de l’Horloge'], image: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1000&q=85', coordinates: [43.9493, 4.8055] },
  { id: 'honfleur', name: 'Honfleur', region: 'Normandie', tagline: 'Un port de charme aux portes de la mer', category: 'Bord de mer', budget: 100, days: 2, activities: ['Vieux Bassin', 'Galeries d’art', 'Balade sur le port', 'Cuisine normande'], places: ['Vieux Bassin', 'Église Sainte-Catherine', 'Jardin des Personnalités'], image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1000&q=85', coordinates: [49.4198, 0.2329] },
  { id: 'rocamadour', name: 'Rocamadour', region: 'Occitanie', tagline: 'Un village suspendu au-dessus du canyon', category: 'Insolite', budget: 85, days: 2, activities: ['Cité médiévale', 'Randonnée', 'Point de vue', 'Découverte du terroir'], places: ['Cité religieuse', 'Grand Escalier', 'Remparts du château'], image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=85', coordinates: [44.7995, 1.6186] }
]
