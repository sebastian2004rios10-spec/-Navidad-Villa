import * as THREE from "../js/three.module.js";

export default function ESCP02({x, y, z}){ //no colocar valor a x,y,z

//cuerpo
var geometry1 = new THREE.SphereGeometry(5.5,32,32);
var material1 = new THREE.MeshLambertMaterial({color: 0xF5F5F5, side: THREE.DoubleSide});
var mesh1 = new THREE.Mesh(geometry1,material1);
mesh1.scale.set(1,1.15,0.95);
mesh1.position.set(0,9.5,0);
//scene.add(mesh1);

//piernas
var geometry2 = new THREE.CylinderGeometry(2.2,2.4,4.4,20);
var material2 = new THREE.MeshLambertMaterial({color: 0xF5F5F5, side: THREE.DoubleSide});
var mesh2 = new THREE.Mesh(geometry2,material2);
mesh2.position.set(-2.6,3.6,0);
//scene.add(mesh2);

var geometry3 = new THREE.CylinderGeometry(2.2,2.4,4.4,20);
var material3 = new THREE.MeshLambertMaterial({color: 0xF5F5F5, side: THREE.DoubleSide});
var mesh3 = new THREE.Mesh(geometry3,material3);
mesh3.position.set(2.6,3.6,0);
//scene.add(mesh3);

//pies
var geometry4 = new THREE.SphereGeometry(2.4,24,24);
var material4 = new THREE.MeshLambertMaterial({color: 0xF5F5F5, side: THREE.DoubleSide});
var mesh4 = new THREE.Mesh(geometry4,material4);
mesh4.scale.set(1.1,0.55,1.4);
mesh4.position.set(-2.6,1.3,1.2);
//scene.add(mesh4);

var geometry5 = new THREE.SphereGeometry(2.4,24,24);
var material5 = new THREE.MeshLambertMaterial({color: 0xF5F5F5, side: THREE.DoubleSide});
var mesh5 = new THREE.Mesh(geometry5,material5);
mesh5.scale.set(1.1,0.55,1.4);
mesh5.position.set(2.6,1.3,1.2);
//scene.add(mesh5);

//cabeza
var geometry6 = new THREE.SphereGeometry(4,32,32);
var material6 = new THREE.MeshLambertMaterial({color: 0xF5F5F5, side: THREE.DoubleSide});
var mesh6 = new THREE.Mesh(geometry6,material6);
mesh6.position.set(0,17.5,0.3);
//scene.add(mesh6);

// hocico
var geometry7 = new THREE.SphereGeometry(1.9,24,24);
var material7 = new THREE.MeshLambertMaterial({color: 0xE8C47E, side: THREE.DoubleSide});
var mesh7 = new THREE.Mesh(geometry7,material7);
mesh7.scale.set(1.15,0.9,0.9);
mesh7.position.set(0,16.6,3.6);
//scene.add(mesh7);

// nariz
var geometry8 = new THREE.SphereGeometry(0.6,16,16);
var material8 = new THREE.MeshLambertMaterial({color: 0x3B1F14, side: THREE.DoubleSide});
var mesh8 = new THREE.Mesh(geometry8,material8);
mesh8.position.set(0,17.4,5.2);
//scene.add(mesh8);

// ojos
var geometry9 = new THREE.SphereGeometry(0.35,16,16);
var material9 = new THREE.MeshLambertMaterial({color: 0x3B1F14, side: THREE.DoubleSide});
var mesh9 = new THREE.Mesh(geometry9,material9);
mesh9.position.set(-1.5,18.4,3.8);
//scene.add(mesh9);

var geometry10 = new THREE.SphereGeometry(0.35,16,16);
var material10 = new THREE.MeshLambertMaterial({color: 0x3B1F14, side: THREE.DoubleSide});
var mesh10 = new THREE.Mesh(geometry10,material10);
mesh10.position.set(1.5,18.4,3.8);
//scene.add(mesh10);

// orejas
var geometry11 = new THREE.SphereGeometry(1.3,20,20);
var material11 = new THREE.MeshLambertMaterial({color: 0xF5F5F5, side: THREE.DoubleSide});
var mesh11 = new THREE.Mesh(geometry11,material11);
mesh11.position.set(-3.7,19.3,0);
//scene.add(mesh11);

var geometry12 = new THREE.SphereGeometry(1.3,20,20);
var material12 = new THREE.MeshLambertMaterial({color: 0xF5F5F5, side: THREE.DoubleSide});
var mesh12 = new THREE.Mesh(geometry12,material12);
mesh12.position.set(3.7,19.3,0);
//scene.add(mesh12);

// interior de las orejas
var geometry13 = new THREE.SphereGeometry(0.8,16,16);
var material13 = new THREE.MeshLambertMaterial({color: 0xE8C47E, side: THREE.DoubleSide});
var mesh13 = new THREE.Mesh(geometry13,material13);
mesh13.position.set(-3.7,19.3,0.8);
//scene.add(mesh13);

var geometry14 = new THREE.SphereGeometry(0.8,16,16);
var material14 = new THREE.MeshLambertMaterial({color: 0xE8C47E, side: THREE.DoubleSide});
var mesh14 = new THREE.Mesh(geometry14,material14);
mesh14.position.set(3.7,19.3,0.8);
//scene.add(mesh14);

//gorro
var geometry15 = new THREE.SphereGeometry(4.2,32,32,0,Math.PI*2,0,Math.PI/2);
var material15 = new THREE.MeshLambertMaterial({color: 0xC8102E, side: THREE.DoubleSide});
var mesh15 = new THREE.Mesh(geometry15,material15);
mesh15.scale.set(1,0.8,1);
mesh15.position.set(0,20.6,0);
//scene.add(mesh15);

// borde blanco del gorro
var geometry16 = new THREE.TorusGeometry(4,0.9,16,32);
var material16 = new THREE.MeshLambertMaterial({color: 0xF5F5F5, side: THREE.DoubleSide});
var mesh16 = new THREE.Mesh(geometry16,material16);
mesh16.rotation.x = Math.PI / 2;
mesh16.position.set(0,20.9,0);
//scene.add(mesh16);

//bufanda
var geometry17 = new THREE.TorusGeometry(3.3,0.95,16,32);
var material17 = new THREE.MeshLambertMaterial({color: 0xC8102E, side: THREE.DoubleSide});
var mesh17 = new THREE.Mesh(geometry17,material17);
mesh17.rotation.x = Math.PI / 2;
mesh17.position.set(0,14.2,0.2);
//scene.add(mesh17);

//brazos
var geometry18 = new THREE.CylinderGeometry(1.4,1.7,4,20);
var material18 = new THREE.MeshLambertMaterial({color: 0xF5F5F5, side: THREE.DoubleSide});
var mesh18 = new THREE.Mesh(geometry18,material18);
mesh18.position.set(-6.2,13.2,0.5);
mesh18.rotation.z = 1.22;
//scene.add(mesh18);

var geometry19 = new THREE.CylinderGeometry(1.4,1.7,4,20);
var material19 = new THREE.MeshLambertMaterial({color: 0xF5F5F5, side: THREE.DoubleSide});
var mesh19 = new THREE.Mesh(geometry19,material19);
mesh19.position.set(6.2,13.2,0.5);
mesh19.rotation.z = -1.22;
//scene.add(mesh19);

// manos
var geometry20 = new THREE.SphereGeometry(1.9,24,24);
var material20 = new THREE.MeshLambertMaterial({color: 0xF5F5F5, side: THREE.DoubleSide});
var mesh20 = new THREE.Mesh(geometry20,material20);
mesh20.scale.set(1,1.1,0.6);
mesh20.position.set(-8.9,14.1,0.6);
//scene.add(mesh20);

var geometry21 = new THREE.SphereGeometry(1.9,24,24);
var material21 = new THREE.MeshLambertMaterial({color: 0xF5F5F5, side: THREE.DoubleSide});
var mesh21 = new THREE.Mesh(geometry21,material21);
mesh21.scale.set(1,1.1,0.6);
mesh21.position.set(8.9,14.1,0.6);
//scene.add(mesh21);

// almohadillas de las manos
var geometry22 = new THREE.SphereGeometry(1.1,20,20);
var material22 = new THREE.MeshLambertMaterial({color: 0xE8C47E, side: THREE.DoubleSide});
var mesh22 = new THREE.Mesh(geometry22,material22);
mesh22.scale.set(1,1.1,0.3);
mesh22.position.set(-8.9,13.9,1.5);
//scene.add(mesh22);

var geometry23 = new THREE.SphereGeometry(1.1,20,20);
var material23 = new THREE.MeshLambertMaterial({color: 0xE8C47E, side: THREE.DoubleSide});
var mesh23 = new THREE.Mesh(geometry23,material23);
mesh23.scale.set(1,1.1,0.3);
mesh23.position.set(8.9,13.9,1.5);
//scene.add(mesh23);

// deditos mano izquierda
var geometry24 = new THREE.SphereGeometry(0.35,12,12);
var material24 = new THREE.MeshLambertMaterial({color: 0xE8C47E, side: THREE.DoubleSide});
var mesh24 = new THREE.Mesh(geometry24,material24);
mesh24.position.set(-10,15.3,1.6);
//scene.add(mesh24);

var geometry25 = new THREE.SphereGeometry(0.35,12,12);
var material25 = new THREE.MeshLambertMaterial({color: 0xE8C47E, side: THREE.DoubleSide});
var mesh25 = new THREE.Mesh(geometry25,material25);
mesh25.position.set(-10.3,14.1,1.6);
//scene.add(mesh25);

var geometry26 = new THREE.SphereGeometry(0.35,12,12);
var material26 = new THREE.MeshLambertMaterial({color: 0xE8C47E, side: THREE.DoubleSide});
var mesh26 = new THREE.Mesh(geometry26,material26);
mesh26.position.set(-10,12.9,1.6);
//scene.add(mesh26);

// deditos mano derecha
var geometry27 = new THREE.SphereGeometry(0.35,12,12);
var material27 = new THREE.MeshLambertMaterial({color: 0xE8C47E, side: THREE.DoubleSide});
var mesh27 = new THREE.Mesh(geometry27,material27);
mesh27.position.set(10,15.3,1.6);
//scene.add(mesh27);

var geometry28 = new THREE.SphereGeometry(0.35,12,12);
var material28 = new THREE.MeshLambertMaterial({color: 0xE8C47E, side: THREE.DoubleSide});
var mesh28 = new THREE.Mesh(geometry28,material28);
mesh28.position.set(10.3,14.1,1.6);
//scene.add(mesh28);

var geometry29 = new THREE.SphereGeometry(0.35,12,12);
var material29 = new THREE.MeshLambertMaterial({color: 0xE8C47E, side: THREE.DoubleSide});
var mesh29 = new THREE.Mesh(geometry29,material29);
mesh29.position.set(10,12.9,1.6);
//scene.add(mesh29);

// 🐻 Grupo del escenario
const ESCP02 = new THREE.Group();
ESCP02.add(mesh1,mesh2,mesh3,mesh4,mesh5,mesh6,mesh7,mesh8,mesh9,mesh10,mesh11,mesh12,mesh13,mesh14,mesh15,mesh16,mesh17,mesh18,mesh19,mesh20,mesh21,mesh22,mesh23,mesh24,mesh25,mesh26,mesh27,mesh28,mesh29);
ESCP02.position.set(x,y,z); //no colocar valor a x,y,z

return ESCP02;
}