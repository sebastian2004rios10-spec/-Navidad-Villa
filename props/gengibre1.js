import * as THREE from "../js/three.module.js";
export default function ESCS01({x, y, z}) {

    

// PINO 1 

// cabeza
var geometry01 = new THREE.CylinderGeometry(5, 5, 0.8, 32);
var material = new THREE.MeshLambertMaterial({ color: 0xF7A205, side: THREE.DoubleSide });
var mesh01 = new THREE.Mesh(geometry01, material);
//scene.add(mesh01);
mesh01.scale.set(1.5, 2, 1.5); 
mesh01.position.set(2, 39, 1);
mesh01.rotation.set(Math.PI/2,0,0);

//torso
var geometry02 = new THREE.CylinderGeometry(5, 5, 0.8, 32);
var material = new THREE.MeshLambertMaterial({ color: 0xF7A205, side: THREE.DoubleSide });
var mesh02 = new THREE.Mesh(geometry02, material);
//scene.add(mesh02);
mesh02.scale.set(1.5, 2, 2.5); 
mesh02.position.set(2, 21, 1);
mesh02.rotation.set(Math.PI/2,0,0);

//brasos
var geometry03 = new THREE.CylinderGeometry(5, 5, 0.8, 32);
var material = new THREE.MeshLambertMaterial({ color: 0xF7A205 , side: THREE.DoubleSide });
var mesh03 = new THREE.Mesh(geometry03, material);
//scene.add(mesh03);
mesh03.scale.set(3,1,1); 
mesh03.position.set(2, 28, 1);
mesh03.rotation.set(Math.PI/2,0,0);

//pie izquierdo
var geometry04 = new THREE.CylinderGeometry(5, 5, 0.8, 32);
var material = new THREE.MeshLambertMaterial({ color: 0xF7A205 , side: THREE.DoubleSide });
var mesh04 = new THREE.Mesh(geometry03, material);
//scene.add(mesh04);
mesh04.scale.set(3,1,1); 
mesh04.position.set(-1, 15, 1);
mesh04.rotation.set(Math.PI/2, Math.PI/3, 0);

//pie derecho
var geometry05 = new THREE.CylinderGeometry(5, 5, 0.8, 32);
var material = new THREE.MeshLambertMaterial({ color: 0xF7A205 , side: THREE.DoubleSide });
var mesh05 = new THREE.Mesh(geometry03, material);
//scene.add(mesh05);
mesh05.scale.set(3,1,1); 
mesh05.position.set(4, 15, 1);
mesh05.rotation.set(Math.PI/2, -Math.PI/3, 0);

//GLASEADO
//cabeza
var geometry06 = new THREE.TorusGeometry(5, 0.5, 16, 32);
var material = new THREE.MeshLambertMaterial({ color: 0xF5F1F0, side: THREE.DoubleSide });
var mesh06 = new THREE.Mesh(geometry06, material);
//scene.add(mesh06);
mesh06.scale.set(1.6, 1.6, 1.5); 
mesh06.position.set(2, 39, 1);

//torzo
var geometry07 = new THREE.TorusGeometry(5, 0.5, 16, 32);
var material = new THREE.MeshLambertMaterial({ color: 0xF5F1F0, side: THREE.DoubleSide });
var mesh07 = new THREE.Mesh(geometry07, material);
//scene.add(mesh07);
mesh07.scale.set(1.5, 2.5, 2.5); 
mesh07.position.set(2, 21, 1);

//brazos
var geometry08 = new THREE.TorusGeometry(5, 0.5, 16, 32);
var material = new THREE.MeshLambertMaterial({ color: 0xF5F1F0, side: THREE.DoubleSide });
var mesh08 = new THREE.Mesh(geometry08, material);
//scene.add(mesh08);
mesh08.scale.set(3, 1, 1); 
mesh08.position.set(2, 28, 1);

//pie izquierdo
var geometry09 = new THREE.TorusGeometry(5, 0.5, 16, 32);
var material = new THREE.MeshLambertMaterial({ color: 0xF5F1F0, side: THREE.DoubleSide });
var mesh09 = new THREE.Mesh(geometry09, material);
//scene.add(mesh09);
mesh09.scale.set(3, 1, 1); 
mesh09.position.set(-1, 15, 1);
mesh09.rotation.set(0,0,Math.PI/3);

//pie derecho
var geometry10 = new THREE.TorusGeometry(5, 0.5, 16, 32);
var material = new THREE.MeshLambertMaterial({ color: 0xF5F1F0, side: THREE.DoubleSide });
var mesh10 = new THREE.Mesh(geometry10, material);
//scene.add(mesh10);
mesh10.scale.set(3, 1, 1); 
mesh10.position.set(4, 14.9, 1);
mesh10.rotation.set(0,0,-Math.PI/3);

//OJOS
//OJO IZQUIERDO
//  iris azul ojo izquierdo
var geometry11 = new THREE.SphereGeometry(2,32, 32);
var material = new THREE.MeshLambertMaterial({ color: 0x2742F5, side: THREE.DoubleSide });
var mesh11= new THREE.Mesh(geometry11, material);
//scene.add(mesh11);
mesh11.scale.set(0.9, 0.9, 0.9); 
mesh11.position.set(-1, 40, 2);

// pupila ojo izquierdo
var geometry12 = new THREE.SphereGeometry(2,32, 32);
var material = new THREE.MeshLambertMaterial({ color: 0x0D0D0D, side: THREE.DoubleSide });
var mesh12= new THREE.Mesh(geometry12, material);
//scene.add(mesh12);
mesh12.scale.set(0.7, 0.7, 0.7); 
mesh12.position.set(-1, 40, 3);

//OJO DERECHO
// esclerotica / iris azul ojo derecho
var geometry13 = new THREE.SphereGeometry(2,32, 32);
var material = new THREE.MeshLambertMaterial({ color: 0x2742F5, side: THREE.DoubleSide });
var mesh13= new THREE.Mesh(geometry13, material);
//scene.add(mesh13);
mesh13.scale.set(0.9, 0.9, 0.9); 
mesh13.position.set(5, 40, 2);

// pupila ojo derecho
var geometry14 = new THREE.SphereGeometry(2,32, 32);
var material = new THREE.MeshLambertMaterial({ color: 0x0D0D0D, side: THREE.DoubleSide });
var mesh14= new THREE.Mesh(geometry14, material);
//scene.add(mesh14);
mesh14.scale.set(0.7, 0.7, 0.7);
mesh14.position.set(5, 40, 3);

//SONRISA
var geometry15 = new THREE.TorusGeometry(1.2, 0.25, 16, 32, Math.PI); 
var material = new THREE.MeshLambertMaterial({ color: 0xF72605, side: THREE.DoubleSide });
var mesh15= new THREE.Mesh(geometry15, material);
//scene.add(mesh15);
mesh15.position.set(2, 37, 2.2);
mesh15.scale.set(1, 1, 1); 
mesh15.rotation.set(0, 0, Math.PI);

//vestido
// falda / capa inferior blanca del vestido
var geometry16 = new THREE.ConeGeometry(3,6, 12);
var material = new THREE.MeshLambertMaterial({ color: 0xF7F5F5, side: THREE.DoubleSide });
var mesh16= new THREE.Mesh(geometry16, material);
//scene.add(mesh16);
mesh16.scale.set(5.5, 3, 2); 
mesh16.position.set(2, 19, 1);

// capa roja inferior del vestido
var geometry17 = new THREE.ConeGeometry(3,6, 12);
var material = new THREE.MeshLambertMaterial({ color: 0x780606, side: THREE.DoubleSide });
var mesh17= new THREE.Mesh(geometry17, material);
//scene.add(mesh17);
mesh17.scale.set(5, 3, 2); 
mesh17.position.set(2, 22, 1);

// capa roja media del vestido
var geometry18 = new THREE.ConeGeometry(3,6, 12);
var material = new THREE.MeshLambertMaterial({ color: 0x780606, side: THREE.DoubleSide });
var mesh18= new THREE.Mesh(geometry18, material);
//scene.add(mesh18);
mesh18.scale.set(4.5, 3, 2); 
mesh18.position.set(2, 25, 1);

// capa roja superior del vestido
var geometry19 = new THREE.ConeGeometry(3,6, 12);
var material = new THREE.MeshLambertMaterial({ color: 0x780606, side: THREE.DoubleSide });
var mesh19= new THREE.Mesh(geometry19, material);
//scene.add(mesh19);
mesh19.scale.set(4, 3, 2); 
mesh19.position.set(2, 28, 1);

//collar

// cuenta central del collar
var geometry20 = new THREE.SphereGeometry(2,32, 32);
var material = new THREE.MeshLambertMaterial({ color: 0xFCFF2E, side: THREE.DoubleSide });
var mesh20= new THREE.Mesh(geometry20, material);
//scene.add(mesh20);
mesh20.scale.set(0.8, 0.8, 0.8); 
mesh20.position.set(2, 33, 2);

// cuenta derecha 1 del collar
var geometry21 = new THREE.SphereGeometry(2,32, 32);
var material = new THREE.MeshLambertMaterial({ color: 0xFCFF2E, side: THREE.DoubleSide });
var mesh21= new THREE.Mesh(geometry21, material);
//scene.add(mesh21);
mesh21.scale.set(0.7, 0.7, 0.7); 
mesh21.position.set(4.5, 33, 2);

// cuenta derecha 2 del collar
var geometry22 = new THREE.SphereGeometry(2,32, 32);
var material = new THREE.MeshLambertMaterial({ color: 0xFCFF2E, side: THREE.DoubleSide });
var mesh22= new THREE.Mesh(geometry22, material);
//scene.add(mesh22);
mesh22.scale.set(0.7, 0.7, 0.7); 
mesh22.position.set(6.5, 33, 2);

// cuenta izquierda 1 del collar
var geometry23 = new THREE.SphereGeometry(2,32, 32);
var material = new THREE.MeshLambertMaterial({ color: 0xFCFF2E, side: THREE.DoubleSide });
var mesh23= new THREE.Mesh(geometry23, material);
//scene.add(mesh23);
mesh23.scale.set(0.7, 0.7, 0.7); 
mesh23.position.set(-0.5, 33, 2);

// cuenta izquierda 2 del collar
var geometry24 = new THREE.SphereGeometry(2,32, 32);
var material = new THREE.MeshLambertMaterial({ color: 0xFCFF2E, side: THREE.DoubleSide });
var mesh24= new THREE.Mesh(geometry24, material);
//scene.add(mesh24);
mesh24.scale.set(0.7, 0.7, 0.7); 
mesh24.position.set(-2, 33, 2);

//aretes
// arete derecho
var geometry25 = new THREE.SphereGeometry(2,32, 32);
var material = new THREE.MeshLambertMaterial({ color: 0xFCFF2E, side: THREE.DoubleSide });
var mesh25= new THREE.Mesh(geometry25, material);
//scene.add(mesh25);
mesh25.scale.set(0.7, 0.7, 0.7); 
mesh25.position.set(10, 38, 2);

// arete izquierdo
var geometry26 = new THREE.SphereGeometry(2,32, 32);
var material = new THREE.MeshLambertMaterial({ color: 0xFCFF2E, side: THREE.DoubleSide });
var mesh26= new THREE.Mesh(geometry26, material);
//scene.add(mesh26);
mesh26.scale.set(0.7, 0.7, 0.7); 
mesh26.position.set(-6, 38, 2);

//moño
// centro del moño
var geometry27 = new THREE.BoxGeometry(2,2, 2);
var material = new THREE.MeshLambertMaterial({ color: 0xFF0000, side: THREE.DoubleSide });
var mesh27= new THREE.Mesh(geometry27, material);
//scene.add(mesh27);
mesh27.scale.set(1.3, 1.3, 1.3); 
mesh27.position.set(2, 46.5, 1);

// lado izquierdo del moño
var geometry28 = new THREE.ConeGeometry(3,6, 12);
var material = new THREE.MeshLambertMaterial({ color: 0xFF0000, side: THREE.DoubleSide });
var mesh28= new THREE.Mesh(geometry28, material);
//scene.add(mesh28);
mesh28.scale.set(1, 0.5, 0.5); 
mesh28.position.set(0.5, 46.5, 2);
mesh28.rotation.set(0,0,-Math.PI/2);

// lado derecho del moño
var geometry29 = new THREE.ConeGeometry(3,6, 12);
var material = new THREE.MeshLambertMaterial({ color: 0xFF0000, side: THREE.DoubleSide });
var mesh29= new THREE.Mesh(geometry29, material);
//scene.add(mesh29);
mesh29.scale.set(1, 0.5, 0.5); 
mesh29.position.set(3, 46.5, 2);
mesh29.rotation.set(0,0,Math.PI/2);

const ESCS01 = new THREE.Group();
ESCS01.add(mesh01,mesh02,mesh03,mesh04,mesh05,mesh06,mesh07,mesh08,mesh09,mesh10,mesh11,mesh12,mesh13,mesh14,mesh15,mesh16,mesh17,mesh18,mesh19,mesh20,mesh21,mesh22,mesh23,mesh24,mesh25
    ,mesh26,mesh27,mesh28,mesh29);
ESCS01.position.set(x,y,z);

return ESCS01;
}
