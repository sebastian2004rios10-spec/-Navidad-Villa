import * as THREE from "../js/three.module.js";
 
export default function ESC03P({x, y, z}){ //no colocar valor a x,y,z

//poste
var geometry1 = new THREE.CylinderGeometry(0.8,0.8,2,24);
var material1 = new THREE.MeshLambertMaterial({color: 0xC8102E, side: THREE.DoubleSide});
var mesh1 = new THREE.Mesh(geometry1,material1);
mesh1.position.set(0,1,0);
//scene.add(mesh1);

var geometry2 = new THREE.CylinderGeometry(0.8,0.8,2,24);
var material2 = new THREE.MeshLambertMaterial({color: 0xF5F5F5, side: THREE.DoubleSide});
var mesh2 = new THREE.Mesh(geometry2,material2);
mesh2.position.set(0,3,0);
//scene.add(mesh2);

var geometry3 = new THREE.CylinderGeometry(0.8,0.8,2,24);
var material3 = new THREE.MeshLambertMaterial({color: 0xC8102E, side: THREE.DoubleSide});
var mesh3 = new THREE.Mesh(geometry3,material3);
mesh3.position.set(0,5,0);
//scene.add(mesh3);

var geometry4 = new THREE.CylinderGeometry(0.8,0.8,2,24);
var material4 = new THREE.MeshLambertMaterial({color: 0xF5F5F5, side: THREE.DoubleSide});
var mesh4 = new THREE.Mesh(geometry4,material4);
mesh4.position.set(0,7,0);
//scene.add(mesh4);

var geometry5 = new THREE.CylinderGeometry(0.8,0.8,2,24);
var material5 = new THREE.MeshLambertMaterial({color: 0xC8102E, side: THREE.DoubleSide});
var mesh5 = new THREE.Mesh(geometry5,material5);
mesh5.position.set(0,9,0);
//scene.add(mesh5);

var geometry6 = new THREE.CylinderGeometry(0.8,0.8,2,24);
var material6 = new THREE.MeshLambertMaterial({color: 0xF5F5F5, side: THREE.DoubleSide});
var mesh6 = new THREE.Mesh(geometry6,material6);
mesh6.position.set(0,11,0);
//scene.add(mesh6);

// punta redondeada del poste
var geometry7 = new THREE.SphereGeometry(0.8,24,24);
var material7 = new THREE.MeshLambertMaterial({color: 0xC8102E, side: THREE.DoubleSide});
var mesh7 = new THREE.Mesh(geometry7,material7);
mesh7.position.set(0,0,0);
//scene.add(mesh7);

// 📮 BUZÓN (más chico)
// base plana de la caja
var geometry8 = new THREE.BoxGeometry(9,0.4,6);
var material8 = new THREE.MeshLambertMaterial({color: 0xC8102E, side: THREE.DoubleSide});
var mesh8 = new THREE.Mesh(geometry8,material8);
mesh8.position.set(0,12.4,0);
//scene.add(mesh8);

// techo en arco (medio cilindro acostado)
var geometry9 = new THREE.CylinderGeometry(3,3,9,32,1,false,0,Math.PI);
var material9 = new THREE.MeshLambertMaterial({color: 0xC8102E, side: THREE.DoubleSide});
var mesh9 = new THREE.Mesh(geometry9,material9);
mesh9.rotation.z = Math.PI / 2;
mesh9.position.set(0,12.6,0);
//scene.add(mesh9);

// tapa trasera
var geometry10 = new THREE.CircleGeometry(3,32,0,Math.PI);
var material10 = new THREE.MeshLambertMaterial({color: 0xC8102E, side: THREE.DoubleSide});
var mesh10 = new THREE.Mesh(geometry10,material10);
mesh10.rotation.y = Math.PI / 2;
mesh10.position.set(4.5,12.6,0);
//scene.add(mesh10);

// interior oscuro (frente)
var geometry11 = new THREE.CircleGeometry(3,32,0,Math.PI);
var material11 = new THREE.MeshLambertMaterial({color: 0x6B0A14, side: THREE.DoubleSide});
var mesh11 = new THREE.Mesh(geometry11,material11);
mesh11.rotation.y = Math.PI / 2;
mesh11.position.set(-4.4,12.6,0);
//scene.add(mesh11);

// puerta abierta
var geometry12 = new THREE.BoxGeometry(3.5,0.3,6.2);
var material12 = new THREE.MeshLambertMaterial({color: 0xC8102E, side: THREE.DoubleSide});
var mesh12 = new THREE.Mesh(geometry12,material12);
mesh12.rotation.z = 0.25;
mesh12.position.set(-6.2,12,0);
//scene.add(mesh12);


var geometry14 = new THREE.BoxGeometry(0.3,2.4,1.1);
var material14 = new THREE.MeshLambertMaterial({color: 0x35B25C, side: THREE.DoubleSide});
var mesh14 = new THREE.Mesh(geometry14,material14);
mesh14.rotation.x = -0.06;
mesh14.position.set(-4.2,13.8,-0.6);
//scene.add(mesh14);

var geometry15 = new THREE.BoxGeometry(0.3,2,1.1);
var material15 = new THREE.MeshLambertMaterial({color: 0xF8C9A0, side: THREE.DoubleSide});
var mesh15 = new THREE.Mesh(geometry15,material15);
mesh15.rotation.x = 0.05;
mesh15.position.set(-4.2,13.6,0.6);
//scene.add(mesh15);

var geometry16 = new THREE.BoxGeometry(0.3,2.2,1.1);
var material16 = new THREE.MeshLambertMaterial({color: 0x6EC6E6, side: THREE.DoubleSide});
var mesh16 = new THREE.Mesh(geometry16,material16);
mesh16.rotation.x = -0.08;
mesh16.position.set(-4.2,13.7,1.8);
//scene.add(mesh16);

// 🚩 BANDERA azul
// base de la bandera
var geometry17 = new THREE.BoxGeometry(1.3,1.3,0.4);
var material17 = new THREE.MeshLambertMaterial({color: 0x07152B, side: THREE.DoubleSide});
var mesh17 = new THREE.Mesh(geometry17,material17);
mesh17.position.set(-0.8,14,2.9);
//scene.add(mesh17);

// palo de la bandera
var geometry18 = new THREE.BoxGeometry(0.7,5,0.4);
var material18 = new THREE.MeshLambertMaterial({color: 0x07152B, side: THREE.DoubleSide});
var mesh18 = new THREE.Mesh(geometry18,material18);
mesh18.position.set(-0.8,16.5,2.9);
//scene.add(mesh18);

// pala de la bandera
var geometry19 = new THREE.BoxGeometry(2.6,1.2,0.35);
var material19 = new THREE.MeshLambertMaterial({color: 0x07152B, side: THREE.DoubleSide});
var mesh19 = new THREE.Mesh(geometry19,material19);
mesh19.position.set(0.15,18.4,2.9);
//scene.add(mesh19);

// 📮 Grupo del escenario
const ESC03 = new THREE.Group();
ESC03.add(mesh1,mesh2,mesh3,mesh4,mesh5,mesh6,mesh7,mesh8,mesh9,mesh10,mesh11,mesh12,mesh14,mesh15,mesh16,mesh17,mesh18,mesh19);
ESC03.rotation.y = Math.PI / 2; //gira el buzón para que la boca mire al frente (+z)
ESC03.position.set(x,y,z); //no colocar valor a x,y,z

return ESC03;
}