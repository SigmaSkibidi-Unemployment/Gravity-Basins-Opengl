#version 330 core
out vec4 FragColor;




uniform vec2 uResolution;

void main(){
	vec2 p = (gl_FragCoord.xy - 0.5 * uResolution) / uResolution.y;


	FragColor = vec4(sin(p.y*200),0.0,0.0,1.0);
}