import * as THREE from "../js/three.module.js";

export default function E01({x, y, z}){ 

//regalo1
//caja roja
var geometry1 = new THREE.BoxGeometry(10,12,10);
var material1 = new THREE.MeshLambertMaterial({color: 0xE81123, side: THREE.DoubleSide});
var mesh1 = new THREE.Mesh(geometry1,material1);
mesh1.position.set(0,6,0);
//scene.add(mesh1);

//listones
var geometry2 = new THREE.BoxGeometry(2,12.2,10.2);
var material2 = new THREE.MeshLambertMaterial({color: 0xFFDB00, side: THREE.DoubleSide});
var mesh2 = new THREE.Mesh(geometry2,material2);
mesh2.position.set(0,6,0);
//scene.add(mesh2);

var geometry3 = new THREE.BoxGeometry(10.2,12.1,2);
var material3 = new THREE.MeshLambertMaterial({color: 0xFFDB00, side: THREE.DoubleSide});
var mesh3 = new THREE.Mesh(geometry3,material3);
mesh3.position.set(0,6,0);
//scene.add(mesh3);

var geometry4 = new THREE.TorusGeometry(1.8,0.6,12,24);
var material4 = new THREE.MeshLambertMaterial({color: 0xFFDB00, side: THREE.DoubleSide});
var mesh4 = new THREE.Mesh(geometry4,material4);
mesh4.position.set(-1.8,14,0);
mesh4.rotation.z = Math.PI / 4;
//scene.add(mesh4);

var geometry5 = new THREE.TorusGeometry(1.8,0.6,12,24);
var material5 = new THREE.MeshLambertMaterial({color: 0xFFDB00, side: THREE.DoubleSide});
var mesh5 = new THREE.Mesh(geometry5,material5);
mesh5.position.set(1.8,14,0);
mesh5.rotation.z = -Math.PI / 4;
//scene.add(mesh5);

//nudo del moño
var geometry6 = new THREE.SphereGeometry(1.1,16,16);
var material6 = new THREE.MeshLambertMaterial({color: 0xFFDB00, side: THREE.DoubleSide});
var mesh6 = new THREE.Mesh(geometry6,material6);
mesh6.position.set(0,13,0);
//scene.add(mesh6);

//regalo2
//caja rosa
var geometry7 = new THREE.BoxGeometry(12,5,8);
var material7 = new THREE.MeshLambertMaterial({color: 0xF52784, side: THREE.DoubleSide});
var mesh7 = new THREE.Mesh(geometry7,material7);
mesh7.position.set(-10,2.5,10);
//scene.add(mesh7);

//listones
var geometry8 = new THREE.BoxGeometry(2.2,5.2,8.2);
var material8 = new THREE.MeshLambertMaterial({color: 0x35B25C, side: THREE.DoubleSide});
var mesh8 = new THREE.Mesh(geometry8,material8);
mesh8.position.set(-10,2.5,10);
//scene.add(mesh8);

var geometry9 = new THREE.BoxGeometry(12.2,5.1,2.2);
var material9 = new THREE.MeshLambertMaterial({color: 0x35B25C, side: THREE.DoubleSide});
var mesh9 = new THREE.Mesh(geometry9,material9);
mesh9.position.set(-10,2.5,10);
//scene.add(mesh9);

var geometry10 = new THREE.TorusGeometry(1.4,0.45,12,24);
var material10 = new THREE.MeshLambertMaterial({color: 0x35B25C, side: THREE.DoubleSide});
var mesh10 = new THREE.Mesh(geometry10,material10);
mesh10.position.set(-11.4,6.8,10);
mesh10.rotation.z = Math.PI / 4;
//scene.add(mesh10);

var geometry11 = new THREE.TorusGeometry(1.4,0.45,12,24);
var material11 = new THREE.MeshLambertMaterial({color: 0x35B25C, side: THREE.DoubleSide});
var mesh11 = new THREE.Mesh(geometry11,material11);
mesh11.position.set(-8.6,6.8,10);
mesh11.rotation.z = -Math.PI / 4;
//scene.add(mesh11);

//nudo del moño
var geometry12 = new THREE.SphereGeometry(0.8,16,16);
var material12 = new THREE.MeshLambertMaterial({color: 0x35B25C, side: THREE.DoubleSide});
var mesh12 = new THREE.Mesh(geometry12,material12);
mesh12.position.set(-10,6,10);
//scene.add(mesh12);

//regalo3
//caja azul
var geometry13 = new THREE.BoxGeometry(8,9,8);
var material13 = new THREE.MeshLambertMaterial({color: 0x2742F5, side: THREE.DoubleSide});
var mesh13 = new THREE.Mesh(geometry13,material13);
mesh13.position.set(8,4.5,10);
//scene.add(mesh13);

//listones
var geometry14 = new THREE.BoxGeometry(1.8,9.2,8.2);
var material14 = new THREE.MeshLambertMaterial({color: 0xE81123, side: THREE.DoubleSide});
var mesh14 = new THREE.Mesh(geometry14,material14);
mesh14.position.set(8,4.5,10);
//scene.add(mesh14);

var geometry15 = new THREE.BoxGeometry(8.2,9.1,1.8);
var material15 = new THREE.MeshLambertMaterial({color: 0xE81123, side: THREE.DoubleSide});
var mesh15 = new THREE.Mesh(geometry15,material15);
mesh15.position.set(8,4.5,10);
//scene.add(mesh15);

var geometry16 = new THREE.TorusGeometry(1.5,0.5,12,24);
var material16 = new THREE.MeshLambertMaterial({color: 0xE81123, side: THREE.DoubleSide});
var mesh16 = new THREE.Mesh(geometry16,material16);
mesh16.position.set(6.5,10.8,10);
mesh16.rotation.z = Math.PI / 4;
//scene.add(mesh16);

var geometry17 = new THREE.TorusGeometry(1.5,0.5,12,24);
var material17 = new THREE.MeshLambertMaterial({color: 0xE81123, side: THREE.DoubleSide});
var mesh17 = new THREE.Mesh(geometry17,material17);
mesh17.position.set(9.5,10.8,10);
mesh17.rotation.z = -Math.PI / 4;
//scene.add(mesh17);

//nudo del moño
var geometry18 = new THREE.SphereGeometry(0.9,16,16);
var material18 = new THREE.MeshLambertMaterial({color: 0xE81123, side: THREE.DoubleSide});
var mesh18 = new THREE.Mesh(geometry18,material18);
mesh18.position.set(8,10,10);
//scene.add(mesh18);

//🎁 Grupo del escenario
const ESC01 = new THREE.Group();
ESC01.add(mesh1,mesh2,mesh3,mesh4,mesh5,mesh6,mesh7,mesh8,mesh9,mesh10,mesh11,mesh12,mesh13,mesh14,mesh15,mesh16,mesh17,mesh18);
ESC01.position.set(x,y,z);

return ESC01;
}