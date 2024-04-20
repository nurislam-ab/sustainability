# Sustainable Products Platform - Software Development Project

> Manufacturing companies have the goal of offering CO2-neutral products in the future, but there is a lack of transparency and expertise regarding the use of sustainable materials and optimized logistic processes.
> We are a Munich-based startup, supporting manufacturing companies in calculating the CO2-emissions of a product (the so-called Product Carbon Footprint) and providing transparency of their current greenhouse gas emissions. Based on this project, we aim to enable manufacturing companies to design sustainable products (EcoDesign) with our software.

## Objectives

- Develop an intelligent EcoDesign Recommendation Algorithm
- Generate insights into the CO2-impact hotspots of a product (materials, components)
- Create scenarios of a product design: change and replace materials and components and get direct insight in the impact on potential greenhouse gas emissions
- Validate the platform with Telusio customers

## Scope

The result of the project is an end-user friendly cloud-based platform. Based on CO2 data from our customers and the intelligent recommendation algorithm the platform automatically visualizes the CO2 emissions, shows possible hot spots and carbon reduction potentials. As a user I can perform scenario analyses regarding the replacement of materials and components and comparison of production costs and CO2 emissions for local production versus abroad.

## Live Demo

[Link](http://ecodesign.io)

## Screenshots

![Homepage](screenshots/.jpg)
![Dashboard](screenshots/.jpg)
![Charts](screenshots/.jpg)
![Auth page](screenshots/.jpg)

## Built With

- React.js
- Redux
- Webpack
- HTML5
- CSS3
- Javascript ES6
- Stylint
- MongoDB
- Node.js
- Express.js

## API endpoints

| Request type | Route                      | Functionality     |
| ------------ | -------------------------- | ----------------- |
| POST         | /signup                    | Sign up user      |
| POST         | /login                     | Login user        |
| POST         | /somerecords               | Add somerecords   |
| GET          | /somerecords               | Some records list |
| GET          | /users/:id                 | View user profile |
| GET          | /somerecords/:id (or slug) | View some record  |

## Code Organisation

### Branches

- dev branch: all the commits should be done into this branch during the sprint. After testing all of the features developed and the state of previously implemented features, the PR should be sent to the main branch
- main branch: main production branch.

### Commit organisation

- Please try to follow commit convention, it could help better to track what is every commit about and to organise the work
- Please try to make only one responsibility for each commit, meaning, it shouldn't be a commit with several features or multiple fixes not related to each other
- Please write meaningful commits so that everyone could understand what has been done at this commit

Quick instructions on the convention:

- feat: introduces a new feature, e.g.:

```
feat: Developed user authentication via email
```

- fix: patches a bug in the codebase, e.g.:

```
fix: Fixed user authentication via email
```

- docs: changes in the doc files, e.g.:

```
docs: Corrected spelling of README
```

- style: implementations and changes in the style, e.g.:

```
style: Implemented styles for the User Authentication form
```

- refactor: code and performance optimisation changes, e.g.:

```
refactor: Reimplemented UserAuthentication component making it an independent component in a separate file
```

```
refactor: Added rate limiting for login attempts to mitigate brute force attacks
```

## Mongo DB Atlas Connection

- username: nurislom.abdurasulov@campus.lmu.de
- password: QLKtP-J+nqvA\*2C
- URL: https://cloud.mongodb.com/v2/66225548880a46347db17a1a#/overview

Currently, it has a sample data.

NOTICE: please add/whitelist your IP address to access the DB. If your IP address is not listed, it will notify your there and you just need to click the button/link there which says "Add your IP address" or something like that.

## Getting Started

To get a local copy up and running follow these simple example steps.

### Prerequisites

- To install the app in your system, make sure you have node/npm installed. [get npm](https://www.npmjs.com/get-npm)

### Setup

- Clone the repository in your system by using following command:

```

git clone https://github.com/nurislam-ab/ecodesign.git

```

### Install

- Next step is to CD into the cloned local repository and then CD into the "client" and "server" folders separately and run this command:

```

npm install

```

### Run the app locally

#### Start development mode in your local environment

- Backend

```

cd server
npm start

```

- Frontend

```

cd client
npm start

```

Runs the app in the development mode.<br />
Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

The page will reload if you make edits.<br />
You will also see any lint errors in the console.

### Build the app for production

```

`npm build`

```

This command builds the app for production to the `build` folder.<br />
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.<br />
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

## Authors

👩‍💻 **Yutzu Chen**

- Github: [@yutzu-chen](https://github.com/yutzu-chen)
- Linkedin: []()

👨‍💻 **Anton Peters**

- Github: [@APeters2807](https://github.com/APeters2807)
- Linkedin: []()

👨‍💻 **Felix Bohlen**

- Github: [@]()
- Linkedin: []()

👨‍💻 **Michael Mauẞ**

- Github: [@michaelmgh](https://github.com/michaelmgh)
- Linkedin: []()

👨‍💻 **Nurislam Abdurasulov**

- Github: [@nurislam-ab](https://github.com/nurislam-ab/)
- Linkedin: [nurislam-ab](https://www.linkedin.com/in/nurislam-ab/)

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

Feel free to check the [issues page](issues/).

## Show your support

Give a ⭐️ if you like this project!

## Acknowledgments

- LMU MMT
- Telusio

## 📝 License

```

```
