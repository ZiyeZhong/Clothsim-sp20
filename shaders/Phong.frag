#version 330

uniform vec4 u_color;
uniform vec3 u_cam_pos;
uniform vec3 u_light_pos;
uniform vec3 u_light_intensity;

in vec4 v_position;
in vec4 v_normal;
in vec2 v_uv;

out vec4 out_color;

void main() {
  // YOUR CODE HERE
    vec4 r = vec4(u_light_pos, 1.0) - v_position;
    float ka = 0.2;
    float kd = 1;
    float ks = 0.8;
    vec4 ia = vec4(1.0, 1.0, 1.0, 0.0);
    float p = 50.0;
    vec4 i = vec4(u_light_intensity, 1.0);
    vec4 l = normalize(r);
    vec4 v = normalize(vec4(u_cam_pos, 1.0) - v_position);
    vec4 h = normalize(l + v);

    vec4 la = ka * ia;
    vec4 ld = kd * (i / (length(r) * length(r))) * max(0.0, dot(v_normal, l));
    vec4 ls = ks * (i / (length(r) * (length(r)))) * pow(max(0.0, dot(v_normal, h)), p);
    out_color = la + ld + ls;
    // (Placeholder code. You will want to replace it.)
//  out_color = (vec4(1, 1, 1, 0) + v_normal) / 2;
  out_color.a = 1;
}

