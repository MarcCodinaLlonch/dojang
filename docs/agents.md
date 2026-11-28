# Com treballem amb agents

## Rols
- **Usuari (alumne)**: decideix, valida cada pla, prova al dispositiu i fa els commits finals.
- **Agent**: proposa, implementa només el que s'ha aprovat i manté la documentació al dia.

## Protocol de cada sessió
1. **Inici**: l'agent llegeix `CLAUDE.md` → `docs/seguiment.md` → docs de la fase actual. Resumeix en 3-5 línies on som i què toca.
2. **Pla**: proposa les tasques concretes de la sessió (fitxers que crearà/modificarà) i les escriu a `docs/seguiment.md` com a "Proposat".
3. **Aprovació**: espera "d'acord" explícit. Si l'usuari canvia alguna cosa, s'actualitza el pla.
4. **Implementació**: tasca per tasca. Després de cada tasca, explica breument què ha fet i com provar-ho.
5. **Validació**: l'usuari prova (`ionic serve` i/o mòbil). Si OK → commit.
6. **Tancament**: l'agent actualitza `docs/seguiment.md` (fet, pendent, decisions, problemes) i el doc del mòdul a `docs/moduls/`.

## Quan l'agent ha de parar i preguntar
- Vol afegir una dependència npm o un plugin.
- Vol crear una carpeta o patró que no és a `docs/02-arquitectura.md`.
- Una tasca implica tocar més fitxers dels previstos al pla.
- Hi ha dues maneres raonables de fer una cosa.
- Un requisit de l'enunciat sembla entrar en conflicte amb una nota del professor.

## Docs per mòdul (`docs/moduls/`)
Un fitxer per pantalla o mòdul, creat quan es comença: `docs/moduls/_plantilla.md`.

## Prompt d'inici recomanat (copiar a cada sessió nova)
```
Llegeix CLAUDE.md i docs/seguiment.md. Digue'm en quina fase som, què està fet
i què proposes per a aquesta sessió. No toquis cap fitxer fins que jo digui "d'acord".
```

## Prompt de tancament recomanat
```
Tanquem la sessió. Actualitza docs/seguiment.md (fet, pendent, decisions, problemes)
i el doc del mòdul que hem tocat. Digue'm el missatge de commit que proposes.
```
