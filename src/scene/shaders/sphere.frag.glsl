// Phase 2: Fragment shader with fresnel and color
// Placeholder
varying vec3 vNormal;
varying vec3 vPosition;

void main() {
  vec3 light = normalize(vec3(1.0, 1.0, 1.0));
  float diffuse = max(dot(vNormal, light), 0.0);
  vec3 color = vec3(1.0) * (0.3 + 0.7 * diffuse);
  gl_FragColor = vec4(color, 1.0);
}
