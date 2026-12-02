import * as THREE from "../js/three.module.js";
import {RoundedBoxGeometry} from "../js/RoundedBoxGeometry.js"
export default function ESC03({x, y, z}) {

    
// BASE DE LA CASA
var textureBaseCabaña = new THREE.TextureLoader().load('./assets/casa.jpg');

// Pared Frontal (z = +1.75)
var geoParedFrontalCabaña = new THREE.PlaneGeometry(3.5, 2.5);
var matParedFrontalCabaña = new THREE.MeshLambertMaterial({ map: textureBaseCabaña, side: THREE.DoubleSide });
var meshParedFrontalCabaña = new THREE.Mesh(geoParedFrontalCabaña, matParedFrontalCabaña);
meshParedFrontalCabaña.position.set(0, 1.25, 1.75);
meshParedFrontalCabaña.castShadow = true;
meshParedFrontalCabaña.receiveShadow = true;

// Pared Trasera (z = -1.75)
var geoParedTraseraCabaña = new THREE.PlaneGeometry(3.5, 2.5);
var matParedTraseraCabaña = new THREE.MeshLambertMaterial({ map: textureBaseCabaña, side: THREE.DoubleSide });
var meshParedTraseraCabaña = new THREE.Mesh(geoParedTraseraCabaña, matParedTraseraCabaña);
meshParedTraseraCabaña.position.set(0, 1.25, -1.75);
meshParedTraseraCabaña.rotation.set(0, Math.PI, 0);
meshParedTraseraCabaña.castShadow = true;
meshParedTraseraCabaña.receiveShadow = true;

// Pared Izquierda (x = -1.75)
var geoParedIzqCabaña = new THREE.PlaneGeometry(3.5, 2.5);
var matParedIzqCabaña = new THREE.MeshLambertMaterial({ map: textureBaseCabaña, side: THREE.DoubleSide });
var meshParedIzqCabaña = new THREE.Mesh(geoParedIzqCabaña, matParedIzqCabaña);
meshParedIzqCabaña.position.set(-1.75, 1.25, 0);
meshParedIzqCabaña.rotation.set(0, -Math.PI / 2, 0);
meshParedIzqCabaña.castShadow = true;
meshParedIzqCabaña.receiveShadow = true;

// Pared Derecha (x = +1.75)
var geoParedDerCabaña = new THREE.PlaneGeometry(3.5, 2.5);
var matParedDerCabaña = new THREE.MeshLambertMaterial({ map: textureBaseCabaña, side: THREE.DoubleSide });
var meshParedDerCabaña = new THREE.Mesh(geoParedDerCabaña, matParedDerCabaña);
meshParedDerCabaña.position.set(1.75, 1.25, 0);
meshParedDerCabaña.rotation.set(0, Math.PI / 2, 0);
meshParedDerCabaña.castShadow = true;
meshParedDerCabaña.receiveShadow = true;

// TRIÁNGULO DEL TECHO
var altoTriangulo = 1.25;
var formaTriangulo = new THREE.Shape();
formaTriangulo.moveTo(-1.75, 0);
formaTriangulo.lineTo(1.75, 0);
formaTriangulo.lineTo(0, altoTriangulo);
formaTriangulo.closePath();

var geoTrianguloCabaña = new THREE.ExtrudeGeometry(formaTriangulo, {
    depth: 3.5,
    bevelEnabled: false
});
geoTrianguloCabaña.translate(0, 0, -1.75);

var matTrianguloCabaña = new THREE.MeshLambertMaterial({
    map: textureBaseCabaña,
    side: THREE.DoubleSide
});
var meshTrianguloCabaña = new THREE.Mesh(geoTrianguloCabaña, matTrianguloCabaña);
meshTrianguloCabaña.position.set(0, 2.5, 0);
meshTrianguloCabaña.castShadow = true;
meshTrianguloCabaña.receiveShadow = true;

// TECHO A DOS AGUAS
var anguloTecho = Math.atan2(altoTriangulo, 1.75);
var largoCaida = Math.hypot(1.75, altoTriangulo) + 0.25;
var geoPanelTecho = new THREE.BoxGeometry(largoCaida, 0.14, 3.9);

var offsetY = Math.cos(anguloTecho) * 0.07;
var offsetX = Math.sin(anguloTecho) * 0.07;

// Panel Izquierdo
var matTechoIzq = new THREE.MeshLambertMaterial({ color: 0xFFFFFF });
var meshTechoIzq = new THREE.Mesh(geoPanelTecho, matTechoIzq);
meshTechoIzq.position.set(-0.875 - offsetX, 2.5 + (altoTriangulo / 2) + offsetY, 0);
meshTechoIzq.rotation.set(0, 0, anguloTecho);
meshTechoIzq.castShadow = true;
meshTechoIzq.receiveShadow = true;

// Panel Derecho
var matTechoDer = new THREE.MeshLambertMaterial({ color: 0xFFFFFF });
var meshTechoDer = new THREE.Mesh(geoPanelTecho, matTechoDer);
meshTechoDer.position.set(0.875 + offsetX, 2.5 + (altoTriangulo / 2) + offsetY, 0);
meshTechoDer.rotation.set(0, 0, -anguloTecho);
meshTechoDer.castShadow = true;
meshTechoDer.receiveShadow = true;

// PUERTA
var geoPuertaCabaña = new RoundedBoxGeometry(1.0, 1.6, 0.2, 4, 0.1);
var matPuertaCabaña = new THREE.MeshLambertMaterial({ color: 0x795548 });
var meshPuertaCabaña = new THREE.Mesh(geoPuertaCabaña, matPuertaCabaña);
meshPuertaCabaña.position.set(0, 0.8, 1.78);
meshPuertaCabaña.castShadow = true;

var geoPerillaCabaña = new THREE.SphereGeometry(0.12, 16, 16);
var matPerillaCabaña = new THREE.MeshLambertMaterial({ color: 0xFFD700 });
var meshPerillaCabaña = new THREE.Mesh(geoPerillaCabaña, matPerillaCabaña);
meshPerillaCabaña.position.set(0.35, 0.8, 1.9);

// VENTANAS
var geoMarcoVentanaC = new RoundedBoxGeometry(0.9, 1.1, 0.15, 4, 0.1);
var geoVentanaC = new RoundedBoxGeometry(0.7, 0.9, 0.2, 4, 0.1);

// Ventana Izquierda
var matMarcoVIzqC = new THREE.MeshLambertMaterial({ color: 0xFFFFFF });
var meshMarcoVIzqC = new THREE.Mesh(geoMarcoVentanaC, matMarcoVIzqC);
meshMarcoVIzqC.position.set(-1.15, 1.4, 1.78);

var matVentanaIzqC = new THREE.MeshLambertMaterial({ color: 0xFFE082 });
var meshVentanaIzqC = new THREE.Mesh(geoVentanaC, matVentanaIzqC);
meshVentanaIzqC.position.set(-1.15, 1.4, 1.81);

// Ventana Derecha
var matMarcoVDerC = new THREE.MeshLambertMaterial({ color: 0xFFFFFF });
var meshMarcoVDerC = new THREE.Mesh(geoMarcoVentanaC, matMarcoVDerC);
meshMarcoVDerC.position.set(1.15, 1.4, 1.78);

var matVentanaDerC = new THREE.MeshLambertMaterial({ color: 0xFFE082 });
var meshVentanaDerC = new THREE.Mesh(geoVentanaC, matVentanaDerC);
meshVentanaDerC.position.set(1.15, 1.4, 1.81);

// CHIMENEA
var geoChimeneaCabaña = new THREE.CylinderGeometry(0.3, 0.3, 2.2, 16);
var matChimeneaCabaña = new THREE.MeshLambertMaterial({ color: 0xB0BEC5 });
var meshChimeneaCabaña = new THREE.Mesh(geoChimeneaCabaña, matChimeneaCabaña);
meshChimeneaCabaña.position.set(-1.1, 3.7, -0.8);
meshChimeneaCabaña.castShadow = true;

// HUMO


const ESC03 = new THREE.Group();
ESC03.add(meshParedFrontalCabaña,meshParedTraseraCabaña,meshParedIzqCabaña,meshParedDerCabaña,meshTrianguloCabaña,meshTechoIzq,
meshTechoDer,meshPuertaCabaña,meshPerillaCabaña,meshMarcoVIzqC,meshVentanaIzqC,meshMarcoVDerC,meshVentanaDerC,meshChimeneaCabaña,
);
ESC03.position.set(x, y, z);

return ESC03;
}