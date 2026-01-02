#version 330 core

#define NUM_SPHERES 2

#define G         4        // stronger attraction (compensates for tiny DELTA)
#define DELTA     0.00035    // small enough to avoid spiral explosion
#define DRAG      0.999999   // almost conservative system
#define MAX_STEPS 1800



out vec4 FragColor;

uniform vec2 uResolution;


//each fragment has mass 1, so the mass of spheres has to be relative
//the equation for the gravitational force is F = G*m/r^2
//where m is the mass of the sphere and r is the distance and G is the gravitational constant
struct Sphere{
	vec2 pos;
	vec3 color;
	float mass;
	float radius;
};
//acceleration is natural to be added however is not needed
struct Fragment{
	vec2 pos;
	vec2 velocity;
};


Fragment physicsStep(Fragment,Sphere[NUM_SPHERES]);
void drawSpheres(vec2,Sphere[NUM_SPHERES]);
int returnCollisionSphereIndex(Fragment,Sphere[NUM_SPHERES]);

void main(){
	vec2 p = (gl_FragCoord.xy - 0.5 * uResolution) / uResolution.y;

	Sphere sphere1 = Sphere(
    vec2(-0.32,  0.04),        // position
    vec3(0.85, 0.45, 0.30),    // warm copper
    10.0,                      // mass
    0.01                     // radius
	);

	Sphere sphere2 = Sphere(
    vec2( 0.30, -0.03),        // position
    vec3(0.35, 0.65, 0.85),    // cool steel blue
    13.0,                      // mass (slightly heavier)
    0.015                      // radius
	);


	Sphere spheres[NUM_SPHERES];
	spheres[0] = sphere1;
	spheres[1] = sphere2;

	FragColor = vec4(0.0,0.0,0.0,0.0);

	Fragment frag = Fragment(p,vec2(-p.x,p.y)*0.25);

	int index = returnCollisionSphereIndex(frag,spheres);


	//temp
	int count = 0;

	while(index==-1&&count<MAX_STEPS){
		frag = physicsStep(frag,spheres);
		index = returnCollisionSphereIndex(frag,spheres);
		count++;
	}
	if(index!=-1){
		FragColor = vec4(spheres[index].color,1.0);
	}
	

	if(count == MAX_STEPS) {
		if(length(spheres[1].pos - frag.pos)<length(spheres[0].pos-frag.pos)){
			FragColor = vec4(spheres[1].color,1.0);
		}
		else{
			FragColor = vec4(spheres[0].color,1.0);
		}
	} 


	drawSpheres(p,spheres);
}


Fragment physicsStep(Fragment fragment,Sphere spheres[NUM_SPHERES]){
	vec2 acceleration = vec2(0.0);
	vec2 r = vec2(0.0);


	for(int i = 0; i<NUM_SPHERES;i++){
		r = spheres[i].pos - fragment.pos;
		//F = ma => a = G/r^2
		float dist = length(r) + 0.03;
		acceleration += normalize(r) * (G * spheres[i].mass / (dist * dist));

	}
	fragment.velocity += acceleration * DELTA;
	fragment.velocity*=DRAG;
	fragment.pos += fragment.velocity * DELTA;

	return fragment;
}

//function returns index of sphere in the event of a collision, -1 otherwise
int returnCollisionSphereIndex(Fragment fragment,Sphere spheres[NUM_SPHERES]){
	for(int i = 0; i < NUM_SPHERES; i++){
		if(length(spheres[i].pos-fragment.pos)<=spheres[i].radius){
			return i;
		}
	}
	return -1;
}

void drawSpheres(vec2 pixelPos,Sphere spheres[NUM_SPHERES]){
	for(int i = 0; i < NUM_SPHERES; i++){
		if(length(spheres[i].pos-pixelPos)<=spheres[i].radius){
			FragColor = vec4(spheres[i].color,1.0);
			if(length(spheres[i].pos-pixelPos)>=spheres[i].radius*0.9){
				FragColor = vec4(0.0,0.0,0.0,1.0);
			}
		}	
	}
}
