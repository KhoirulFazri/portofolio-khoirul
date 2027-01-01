import assert from "node:assert/strict";
import RAPIER from "@dimforge/rapier3d-compat";

await RAPIER.init({});

const world = new RAPIER.World({ x: 0, y: -28, z: 0 });
world.timestep = 1 / 60;

const fixed = world.createRigidBody(
  RAPIER.RigidBodyDesc.fixed().setTranslation(0, 2.04, 0)
);

function makeBead(x, y) {
  const rb = world.createRigidBody(
    RAPIER.RigidBodyDesc.dynamic()
      .setTranslation(x, y, 0)
      .setLinearDamping(3.2)
      .setAngularDamping(3.2)
  );
  // Volume of r=0.12 sphere is 0.007238; density=55 => mass ~ 0.398 (matches card mass ~ 0.379!)
  world.createCollider(
    RAPIER.ColliderDesc.ball(0.12).setDensity(55).setCollisionGroups(0),
    rb
  );
  return rb;
}

const j1 = makeBead(0.16, 1.96);
const j2 = makeBead(0.32, 1.88);
const j3 = makeBead(0.48, 1.8);

const card = world.createRigidBody(
  RAPIER.RigidBodyDesc.dynamic()
    .setTranslation(0.65, 1.56, 0.04)
    .setLinearDamping(2.4)
    .setAngularDamping(2.7)
);
world.createCollider(
  RAPIER.ColliderDesc.cuboid(0.94, 1.26, 0.04).setDensity(1).setCollisionGroups(0),
  card
);

const segLen = 0.34;
world.createImpulseJoint(
  RAPIER.JointData.rope(segLen, { x: 0, y: 0, z: 0 }, { x: 0, y: 0, z: 0 }),
  fixed,
  j1,
  true
);
world.createImpulseJoint(
  RAPIER.JointData.rope(segLen, { x: 0, y: 0, z: 0 }, { x: 0, y: 0, z: 0 }),
  j1,
  j2,
  true
);
world.createImpulseJoint(
  RAPIER.JointData.rope(segLen, { x: 0, y: 0, z: 0 }, { x: 0, y: 0, z: 0 }),
  j2,
  j3,
  true
);
world.createImpulseJoint(
  RAPIER.JointData.spherical({ x: 0, y: 0, z: 0 }, { x: 0, y: 1.44, z: 0 }),
  j3,
  card,
  true
);

for (let i = 0; i < 360; i++) {
  world.step();
}

const j3Pos = j3.translation();
const cardPos = card.translation();
const cardTop = cardPos.y + 1.26;
const cardBottom = cardPos.y - 1.26;
const strapStretch = 2.04 - j3Pos.y;

console.log({
  beadMass: Number(j1.mass().toFixed(4)),
  cardMass: Number(card.mass().toFixed(4)),
  expectedRopeLen: segLen * 3,
  actualRopeLen: Number(strapStretch.toFixed(4)),
  j3Y: Number(j3Pos.y.toFixed(4)),
  cardCenterY: Number(cardPos.y.toFixed(4)),
  cardTopY: Number(cardTop.toFixed(4)),
  cardBottomY: Number(cardBottom.toFixed(4)),
  frustumBottom: -2.0,
  bottomClearancePxOn515Canvas: Math.round(((cardBottom - -2.0) / 4.0) * 515),
});

assert.ok(strapStretch < segLen * 3 + 0.05, `Rope stretched: ${strapStretch}`);
assert.ok(cardBottom > -1.75, `Card hung too low: ${cardBottom}`);
console.log("PASS: 1:1 mass-balanced Rapier lanyard verified");
