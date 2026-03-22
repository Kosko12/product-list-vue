# product-list-vue

## Treść zadania

Przygotuj widok listy produktów ze szczegółami produktu w modalu.

Założenia ogólne:

- wyświetlamy sumarycznie 16 produktów
- 4 produkty wyświetlają się 1 rzędzie na desktop
- po najechaniu na zdjęcie wyświetla się 2 zdjęcie produktu
- posiadają cenę, nazwę, zdjęcie, widoczną na liście
- po kliknięciu widać modal z aktualnie wybranym produktem
- modal zawiera dodatkowo kod produktu, czas realizacji oraz galerię z minimum 3 zdjęciami
- ma spełniać wymagania WCAG
- ma być RWD
- nie musi korzystać z żadnego back-end

## Środowisko deweloperskie

- Node.js 18+
- npm 9+

lub

- Docker

## Proces instalacji

```sh
npm install
```

### Uruchomienie z HMR

```sh
npm run dev
```

### Uruchomienie produkcyjne

```sh
npm run build
```

#### lub z Dockerem:

```sh
docker build -t product-list-vue .
docker run -it -p 8080:8080 --rm --name product-list-vue product-list-vue
```

lub

```sh
./setup.sh
```

### [ESLint](https://eslint.org/)

```sh
npm run lint
```
