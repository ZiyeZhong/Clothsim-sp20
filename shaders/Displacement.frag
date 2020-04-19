#version 330

uniform vec3 u_cam_pos;
uniform vec3 u_light_pos;
uniform vec3 u_light_intensity;

uniform vec4 u_color;

uniform sampler2D u_texture_3;
uniform vec2 u_texture_3_size;

uniform float u_normal_scaling;
uniform float u_height_scaling;

in vec4 v_position;
in vec4 v_normal;
in vec4 v_tangent;
in vec2 v_uv;

out vec4 out_color;

float h(vec2 uv) {
    float h = texture(u_texture_3, uv).r;
  return h;
}

void main() {
  // YOUR CODE HERE
      float du = (h(vec2(v_uv.x + 1.0 / u_texture_3_size.x, v_uv.y)) - h(v_uv)) * u_normal_scaling * u_height_scaling;
      float dv = (h(vec2(v_uv.x, v_uv.y + 1.0 / u_texture_3_size.y)) - h(v_uv)) * u_normal_scaling * u_height_scaling;
      vec3 no = vec3(-du, -dv, 1);
      mat3x3 tbn = mat3x3(v_tangent.xyz, cross(v_normal.xyz, v_tangent.xyz), v_normal.xyz);
      vec3 nd = tbn * no;
          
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
      vec4 ld = kd * (i / (length(r) * length(r))) * max(0.0, dot(vec4(nd, 1.0), l));
      vec4 ls = ks * (i / (length(r) * (length(r)))) * pow(max(0.0, dot(vec4(nd, 1.0), h)), p);
      out_color = la + ld + ls;
      
    // (Placeholder code. You will want to replace it.)
  //  out_color = h;
    out_color.a = 1;
    
}

