let scene=new THREE.Scene()
scene.background=new THREE.Color(0x87ceeb)

let camera=new THREE.PerspectiveCamera(75,innerWidth/innerHeight,0.1,1000)

let renderer=new THREE.WebGLRenderer()
renderer.setSize(innerWidth,innerHeight)
document.body.appendChild(renderer.domElement)

let light=new THREE.DirectionalLight(0xffffff,1)
light.position.set(10,20,10)
scene.add(light)

let ground=new THREE.Mesh(
new THREE.PlaneGeometry(200,200),
new THREE.MeshLambertMaterial({color:0x228b22})
)
ground.rotation.x=-Math.PI/2
scene.add(ground)

let player=new THREE.Mesh(
new THREE.BoxGeometry(1,2,1),
new THREE.MeshLambertMaterial({color:0x8b4513})
)
player.position.y=1
scene.add(player)

camera.position.set(0,5,8)

let sword=new THREE.Mesh(
new THREE.BoxGeometry(0.2,1.5,0.2),
new THREE.MeshLambertMaterial({color:0xcccccc})
)
sword.position.set(0.8,1,0)
player.add(sword)

let obstacles=[]

function createTree(x,z){

let trunk=new THREE.Mesh(
new THREE.CylinderGeometry(0.3,0.3,2),
new THREE.MeshLambertMaterial({color:0x8b4513})
)

trunk.position.set(x,1,z)

let leaves=new THREE.Mesh(
new THREE.SphereGeometry(1),
new THREE.MeshLambertMaterial({color:0x006400})
)

leaves.position.set(x,2.5,z)

scene.add(trunk)
scene.add(leaves)

obstacles.push(trunk)

}

for(let i=0;i<20;i++){
createTree(Math.random()*80-40,Math.random()*80-40)
}

function createRock(x,z){

let rock=new THREE.Mesh(
new THREE.DodecahedronGeometry(1),
new THREE.MeshLambertMaterial({color:0x777777})
)

rock.position.set(x,1,z)
scene.add(rock)
obstacles.push(rock)

}

for(let i=0;i<10;i++){
createRock(Math.random()*80-40,Math.random()*80-40)
}

function createCabin(){

let base=new THREE.Mesh(
new THREE.BoxGeometry(6,3,6),
new THREE.MeshLambertMaterial({color:0x8b4513})
)

base.position.set(30,1.5,30)

let roof=new THREE.Mesh(
new THREE.ConeGeometry(5,2,4),
new THREE.MeshLambertMaterial({color:0x552200})
)

roof.position.set(30,4,30)
roof.rotation.y=Math.PI/4

scene.add(base)
scene.add(roof)

}

createCabin()

let anita=new THREE.Mesh(
new THREE.BoxGeometry(1,2,1),
new THREE.MeshLambertMaterial({color:0xff7777})
)

anita.position.set(30,1,30)
anita.visible=false
scene.add(anita)

let enemies=[]
let enemyHP=[]

for(let i=0;i<10;i++){

let enemy=new THREE.Mesh(
new THREE.BoxGeometry(1,2,1),
new THREE.MeshLambertMaterial({color:0x111111})
)

enemy.position.set(Math.random()*50-25,1,Math.random()*50-25)

scene.add(enemy)

enemies.push(enemy)
enemyHP.push(5)

}

let memories=[]
let texts=[
"Gracias por tantas risas juntos",
"Gracias por tantos recuerdos juntos y experiencias",
"Gracias por tanta felicidad y comprensión",
"Gracias por la compañía y el apoyo",
"Gracias por tanto amor"
]

for(let i=0;i<5;i++){

let mem=new THREE.Mesh(
new THREE.SphereGeometry(0.5),
new THREE.MeshLambertMaterial({color:0xffff00})
)

mem.position.set(Math.random()*50-25,1,Math.random()*50-25)

scene.add(mem)

memories.push(mem)

}

let playerHP=100
let enemiesKilled=0
let memoriesCollected=0

document.getElementById("attack").onclick=function(){

for(let i=0;i<enemies.length;i++){

let e=enemies[i]

if(e.visible){

let dist=player.position.distanceTo(e.position)

if(dist<2){

enemyHP[i]-=2

if(enemyHP[i]<=0){

e.visible=false
enemiesKilled++

}

}

}

}

}

let keys={}

addEventListener("keydown",e=>keys[e.key]=true)
addEventListener("keyup",e=>keys[e.key]=false)

function movePlayer(){

let speed=0.15

let oldX=player.position.x
let oldZ=player.position.z

if(keys["w"])player.position.z-=speed
if(keys["s"])player.position.z+=speed
if(keys["a"])player.position.x-=speed
if(keys["d"])player.position.x+=speed

for(let o of obstacles){

if(player.position.distanceTo(o.position)<1.5){

player.position.x=oldX
player.position.z=oldZ

}

}

}

function enemyAI(){

for(let i=0;i<enemies.length;i++){

let e=enemies[i]

if(!e.visible)continue

let dist=e.position.distanceTo(player.position)

if(dist<10){

let dir=new THREE.Vector3().subVectors(player.position,e.position)
dir.normalize()

e.position.add(dir.multiplyScalar(0.04))

}

if(dist<1.5){

playerHP-=0.1

document.getElementById("playerBar").style.width=playerHP+"%"

}

}

}

function checkMemories(){

for(let i=0;i<memories.length;i++){

let m=memories[i]

if(m.visible && player.position.distanceTo(m.position)<1){

m.visible=false

document.getElementById("message").innerText=texts[i]

memoriesCollected++

sword.scale.y+=0.3

}

}

}

function checkWin(){

if(memoriesCollected==5 && enemiesKilled==10){

anita.visible=true

if(player.position.distanceTo(anita.position)<2){

document.getElementById("letterScreen").style.display="flex"

}

}

}

function animate(){

requestAnimationFrame(animate)

movePlayer()

enemyAI()

checkMemories()

checkWin()

camera.position.x=player.position.x
camera.position.z=player.position.z+8

camera.lookAt(player.position)

renderer.render(scene,camera)

}

animate()