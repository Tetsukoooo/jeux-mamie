// Banque de mots : 6 familles, chaque thème contient 24 mots (4 à 10 lettres sans compter espaces et tirets).
// Pour ajouter un thème : copier une ligne "Nom du thème": "mot, mot, mot...".
var BANQUE = {
  "La maison": {
    "La cuisine": "casserole, poêle, cuillère, fourchette, couteau, assiette, marmite, passoire, louche, fouet, tablier, torchon, bouilloire, saladier, balance, rouleau, moule, râpe, cocotte, évier, placard, carafe, théière, entonnoir",
    "Les meubles": "armoire, commode, buffet, table, chaise, fauteuil, canapé, tabouret, étagère, bureau, coffre, banc, vitrine, chevet, berceau, secrétaire, pouf, bahut, console, guéridon, tiroir, miroir, divan, lampadaire",
    "Le ménage": "balai, éponge, chiffon, savon, lessive, seau, détergent, plumeau, brosse, poubelle, aspirateur, poussière, repassage, linge, cirage, vaisselle, cintre, propre, rincer, frotter, laver, ranger, essuyer, bassine",
    "La couture": "aiguille, bobine, ciseaux, bouton, ourlet, dentelle, ruban, broderie, patron, tissu, laine, tricot, crochet, maille, pelote, coton, épingle, doublure, velours, satin, mercerie, machine, fermeture, dé à coudre",
    "Les vêtements": "robe, jupe, chemise, pantalon, manteau, écharpe, chapeau, gants, chaussette, gilet, veste, cravate, ceinture, pyjama, bonnet, foulard, chemisier, collant, blouse, casquette, béret, châle, peignoir, culotte",
    "Les bijoux": "collier, bracelet, bague, montre, broche, pendentif, médaille, alliance, perle, diamant, rubis, saphir, émeraude, argent, camée, boucle, chaîne, gourmette, topaze, opale, turquoise, couronne, diadème, écrin",
    "La salle de bain": "baignoire, douche, lavabo, serviette, savonnette, shampoing, peigne, brosse, dentifrice, rasoir, parfum, miroir, robinet, peignoir, coton, crème, gant, mousse, bain, éponge, tapis, armoire, carrelage, séchoir",
    "Le bricolage": "marteau, tournevis, clou, scie, perceuse, pince, tenaille, rabot, échelle, peinture, pinceau, planche, cheville, écrou, boulon, équerre, établi, ponceuse, colle, plâtre, truelle, niveau, lime, mètre"
  },
  "La nature": {
    "Les fleurs": "rose, tulipe, marguerite, violette, pivoine, jonquille, muguet, iris, lilas, œillet, orchidée, pensée, coquelicot, bleuet, dahlia, géranium, hortensia, jacinthe, glycine, mimosa, tournesol, bégonia, primevère, narcisse",
    "Les arbres": "chêne, hêtre, sapin, bouleau, platane, peuplier, tilleul, marronnier, érable, frêne, saule, cyprès, olivier, pommier, cerisier, noyer, acacia, mélèze, séquoia, figuier, poirier, prunier, cèdre, charme",
    "Le jardin": "arrosoir, râteau, bêche, brouette, pelouse, potager, graine, semis, terreau, sécateur, massif, haie, tondeuse, allée, serre, bouquet, bordure, compost, clôture, verger, fleurir, planter, cueillir, tonnelle",
    "Les oiseaux": "merle, mésange, moineau, pigeon, hirondelle, corbeau, hibou, chouette, aigle, faucon, cygne, héron, cigogne, pinson, alouette, coucou, canari, perroquet, mouette, goéland, rossignol, perdrix, bouvreuil, paon",
    "La ferme": "vache, cheval, mouton, chèvre, cochon, poule, canard, lapin, tracteur, étable, grange, foin, paille, fermier, charrue, moisson, troupeau, prairie, basse-cour, poussin, dindon, veau, agneau, clapier",
    "Animaux des bois": "renard, écureuil, sanglier, cerf, biche, faon, blaireau, hérisson, lièvre, loup, belette, fouine, chevreuil, martre, taupe, mulot, hermine, ours, lynx, putois, marmotte, loir, musaraigne, crapaud",
    "Animaux du monde": "lion, tigre, éléphant, girafe, zèbre, singe, crocodile, kangourou, panda, léopard, gazelle, chameau, autruche, gorille, koala, guépard, hyène, tortue, serpent, antilope, buffle, panthère, lama, bison",
    "Les insectes": "abeille, papillon, fourmi, coccinelle, libellule, mouche, moustique, guêpe, bourdon, cigale, grillon, sauterelle, criquet, scarabée, frelon, chenille, puceron, termite, hanneton, cafard, luciole, mante, punaise, taon",
    "La mer": "vague, plage, sable, marée, coquillage, algue, phare, bateau, dauphin, baleine, crabe, étoile, méduse, rocher, falaise, écume, horizon, corail, voilier, pêcheur, port, digue, mouette, galet",
    "La montagne": "sommet, vallée, glacier, chalet, neige, sentier, refuge, torrent, cascade, sapin, marmotte, chamois, edelweiss, alpage, randonnée, piolet, avalanche, crête, rocher, altitude, télésiège, luge, cordée, bouquetin",
    "Le temps qu'il fait": "soleil, pluie, nuage, orage, tonnerre, éclair, neige, grêle, brouillard, vent, tempête, averse, givre, verglas, rosée, brise, chaleur, froid, canicule, arc-en-ciel, bruine, éclaircie, gelée, mistral",
    "Les saisons": "printemps, automne, hiver, bourgeon, vendanges, moisson, feuille, neige, soleil, janvier, février, avril, juillet, août, septembre, octobre, novembre, décembre, chaleur, récolte, froid, vacances, équinoxe, solstice"
  },
  "La table": {
    "Les fruits": "pomme, poire, cerise, fraise, framboise, abricot, pêche, prune, raisin, orange, citron, banane, ananas, melon, pastèque, figue, groseille, cassis, myrtille, mirabelle, mandarine, kiwi, châtaigne, nectarine",
    "Les légumes": "carotte, poireau, navet, tomate, courgette, aubergine, haricot, épinard, chou-fleur, artichaut, asperge, radis, laitue, betterave, potiron, concombre, céleri, endive, poivron, oignon, fenouil, brocoli, petit pois, panais",
    "Les desserts": "tarte, gâteau, crêpe, éclair, meringue, mousse, flan, clafoutis, madeleine, macaron, brioche, gaufre, sorbet, compote, chouquette, religieuse, beignet, biscuit, charlotte, sablé, glace, nougat, far breton, financier",
    "Les fromages": "camembert, roquefort, comté, brie, munster, reblochon, cantal, beaufort, gruyère, emmental, maroilles, livarot, chaource, époisses, morbier, raclette, chèvre, mimolette, salers, neufchâtel, vacherin, tomme, brousse, saint-marc",
    "Les plats": "blanquette, bouillon, cassoulet, choucroute, quiche, gratin, omelette, pot-au-feu, purée, soupe, potage, daube, ragoût, soufflé, aligot, raclette, fondue, couscous, paella, lasagnes, navarin, hachis, piperade, garbure",
    "Les boissons": "café, chocolat, tisane, limonade, diabolo, cidre, vin rouge, champagne, bière, citronnade, orangeade, lait, grenadine, menthe, porto, liqueur, cognac, pastis, nectar, infusion, verveine, camomille, sirop, jus de fruit",
    "Les épices": "poivre, cannelle, vanille, muscade, safran, cumin, paprika, curry, gingembre, thym, laurier, persil, basilic, romarin, menthe, ciboulette, coriandre, estragon, cerfeuil, moutarde, piment, girofle, anis, sauge",
    "Les poissons": "truite, saumon, sardine, thon, sole, cabillaud, maquereau, merlan, brochet, carpe, anguille, hareng, dorade, lotte, turbot, anchois, colin, merlu, perche, mulet, rouget, raie, gardon, lieu noir",
    "La boulangerie": "baguette, croissant, brioche, farine, levure, fournil, pétrin, miche, tartine, chausson, ficelle, boulanger, pain au lait, chouquette, couronne, croûte, bâtard, viennoise, épi de blé, pâton, four à bois, biscotte, sablé, tarte"
  },
  "La France": {
    "Les villes": "Paris, Lyon, Marseille, Toulouse, Nice, Nantes, Bordeaux, Lille, Rennes, Reims, Dijon, Grenoble, Angers, Brest, Limoges, Tours, Amiens, Metz, Perpignan, Besançon, Orléans, Rouen, Nancy, Avignon",
    "Les régions": "Bretagne, Normandie, Alsace, Lorraine, Provence, Bourgogne, Auvergne, Aquitaine, Picardie, Champagne, Corse, Gascogne, Savoie, Limousin, Poitou, Anjou, Berry, Béarn, Artois, Touraine, Périgord, Dauphiné, Vendée, Roussillon",
    "Fleuves et rivières": "Loire, Seine, Rhône, Garonne, Dordogne, Rhin, Marne, Meuse, Moselle, Saône, Durance, Isère, Allier, Cher, Charente, Vienne, Adour, Oise, Yonne, Somme, Ardèche, Vilaine, Mayenne, Creuse",
    "Les départements": "Finistère, Morbihan, Calvados, Gironde, Landes, Hérault, Vaucluse, Aveyron, Lozère, Cantal, Corrèze, Dordogne, Jura, Vosges, Ardennes, Aisne, Sarthe, Orne, Manche, Drôme, Savoie, Gers, Ariège, Nièvre",
    "À Paris": "Tour Eiffel, Louvre, Notre-Dame, Montmartre, Panthéon, Bastille, Opéra, Sorbonne, Invalides, Concorde, Pigalle, Trocadéro, Belleville, Vincennes, Boulogne, Madeleine, Beaubourg, Tuileries, Montsouris, métro, Marais, pont neuf, Orsay, Odéon",
    "Histoire de France": "Napoléon, Clovis, Jeanne d’Arc, Louis, Henri, Molière, Voltaire, Pasteur, De Gaulle, Marianne, Bastille, Versailles, république, royaume, chevalier, château, couronne, révolution, empereur, Richelieu, Colbert, gaulois, croisade, Jaurès",
    "Le village": "église, mairie, école, fontaine, place, marché, lavoir, clocher, boulanger, boucher, épicerie, café, facteur, ruelle, moulin, kiosque, pétanque, monument, cimetière, voisin, banc, pharmacie, maire, pont"
  },
  "Les loisirs": {
    "La musique": "piano, violon, guitare, accordéon, trompette, flûte, tambour, harpe, clarinette, saxophone, orgue, chanson, mélodie, orchestre, refrain, concert, partition, chorale, rythme, valse, opéra, mandoline, cymbale, couplet",
    "La danse": "valse, tango, java, polka, rumba, charleston, madison, bourrée, ballet, salsa, menuet, quadrille, gavotte, farandole, twist, mambo, samba, boléro, flamenco, paso doble, cavalier, musette, guinguette, mazurka",
    "Chanteurs d'hier": "Piaf, Brel, Brassens, Trenet, Aznavour, Barbara, Bécaud, Montand, Ferrat, Dalida, Mouloudji, Fréhel, Bourvil, Salvador, Greco, Mariano, Chevalier, Patachou, Reggiani, Nougaro, Joe Dassin, Moustaki, Ferré, Sardou",
    "Les prénoms d'antan": "Marcel, Germaine, Lucien, Yvette, Raymond, Simone, André, Paulette, Roger, Ginette, Fernand, Suzanne, Maurice, Odette, Robert, Denise, Gaston, Huguette, Albert, Jeannine, Émile, Madeleine, Georges, Colette",
    "Les jeux": "belote, tarot, dominos, échecs, dames, petit bac, scrabble, loto, bridge, rami, billes, marelle, toupie, puzzle, poker, bilboquet, cartes, quilles, pétanque, osselets, solitaire, manille, cerceau, croquet",
    "Les sports": "football, tennis, rugby, cyclisme, natation, judo, escrime, boxe, basket, volley, handball, ski alpin, patinage, équitation, golf, course, marathon, aviron, voile, athlétisme, hockey, plongeon, marche, gymnaste",
    "Au cinéma": "acteur, actrice, film, écran, caméra, vedette, scénario, affiche, comédie, western, projection, décor, costume, séance, billet, entracte, ouvreuse, projecteur, cascade, studio, festival, dialogue, figurant, spectateur",
    "Les voyages": "valise, train, avion, billet, passeport, bagage, hôtel, carte, touriste, croisière, camping, caravane, gare, aéroport, plage, musée, souvenir, autoroute, frontière, guide, douane, itinéraire, escale, départ",
    "Les pays": "France, Espagne, Italie, Portugal, Belgique, Suisse, Allemagne, Grèce, Irlande, Norvège, Suède, Danemark, Pologne, Autriche, Hongrie, Maroc, Tunisie, Égypte, Canada, Mexique, Brésil, Japon, Chine, Australie",
    "Le cirque": "clown, jongleur, acrobate, trapèze, chapiteau, dompteur, fauve, magicien, équilibre, parade, piste, funambule, écuyère, éléphant, cheval, confetti, tambour, maquillage, spectacle, rire, applaudir, caravane, gradins, cerceau"
  },
  "La vie": {
    "La famille": "maman, papa, frère, sœur, cousin, cousine, tante, oncle, neveu, nièce, grand-mère, grand-père, enfant, bébé, jumeau, parrain, marraine, mariage, mari, épouse, gendre, belle-fille, filleul, parent",
    "Les métiers": "boulanger, facteur, médecin, infirmière, coiffeur, plombier, menuisier, maçon, professeur, pompier, jardinier, boucher, cordonnier, horloger, couturière, notaire, avocat, pharmacien, cuisinier, serveur, opticien, pilote, libraire, fleuriste",
    "Métiers d'autrefois": "sabotier, rémouleur, forgeron, lavandière, meunier, charron, tonnelier, vannier, porteur, crieur, ramoneur, allumeur, colporteur, tisserand, cocher, bûcheron, puisatier, chapelier, maréchal, bourrelier, étameur, laitière, vitrier, luthier",
    "L'école": "cahier, crayon, cartable, tableau, craie, encrier, plume, ardoise, maître, maîtresse, dictée, calcul, lecture, récitation, récréation, préau, élève, classe, trousse, gomme, règle, buvard, bon point, pupitre",
    "Noël": "sapin, guirlande, cadeau, bougie, étoile, crèche, renne, traîneau, lutin, cheminée, bûche, dinde, chocolat, réveillon, boule, neige, santon, houx, chaussette, papillote, orange, messe, jouet, père Noël",
    "Le corps": "tête, épaule, genou, coude, cheville, poignet, main, pied, bras, jambe, oreille, bouche, menton, front, joue, cheveux, ventre, cœur, estomac, poumon, doigt, orteil, sourcil, paupière",
    "Les couleurs": "rouge, bleu, vert, jaune, orange, violet, rose, marron, noir, blanc, gris, beige, turquoise, mauve, indigo, bordeaux, pourpre, écarlate, ocre, argenté, doré, saumon, kaki, lavande",
    "Les qualités": "gentil, généreux, patient, courageux, honnête, fidèle, joyeux, tendre, sincère, poli, calme, drôle, aimable, sage, curieux, prudent, modeste, serviable, adroit, élégant, attentif, optimiste, loyal, franc",
    "Les transports": "voiture, autobus, train, vélo, avion, bateau, tramway, camion, moto, métro, taxi, fusée, diligence, calèche, charrette, scooter, péniche, paquebot, planeur, dirigeable, roulotte, barque, ambulance, tandem"
  }
};
