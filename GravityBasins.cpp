#include <glad/glad.h>
#include <GLFW/glfw3.h>

#include <glm/glm.hpp>
#include <iostream>

#include "Shader.h"

void framebuffer_size_callback(GLFWwindow*,int, int);


//sphere
struct Sphere {
	glm::vec2 pos{};
	glm::vec3 color{};
	float gravity{};
};

//quad for texture display
unsigned int stride_verts = 3;
float g_vertices[] = {
	//triangle 1
	-1.0f,1.0f,0.0f,
	1.0f,1.0f,0.0f,
	-1.0f,-1.0f,0.0f,
	//triangle 2
	1.0f,1.0f,0.0f,
	1.0f,-1.0f,0.0f,
	-1.0f,-1.0f,0.0f
};

//constants

float g_deltaT{ 0.015 };
int g_WIDTH{ 800 };
int g_HEIGHT{ 600 };


int main() {
	glfwInit();

	glfwWindowHint(GLFW_CONTEXT_VERSION_MAJOR, 3);
	glfwWindowHint(GLFW_CONTEXT_VERSION_MINOR, 3);
	glfwWindowHint(GLFW_OPENGL_PROFILE, GLFW_OPENGL_CORE_PROFILE);

	GLFWwindow* window = glfwCreateWindow(g_WIDTH, g_HEIGHT, "Gravity basins", NULL, NULL);

	if (window == NULL) {
		std::cout << "Window is null"<<std::endl;
		glfwTerminate();
		return -1;
	}

	glfwMakeContextCurrent(window);

	if (!gladLoadGLLoader((GLADloadproc)glfwGetProcAddress)) {
		std::cout << "Glad initialization failed" << std::endl;
		glfwTerminate();
		return -1;
	}


	glfwSetFramebufferSizeCallback(window, framebuffer_size_callback);
	glViewport(0, 0, g_WIDTH, g_HEIGHT);

	//constants
	Shader displayShader{ "Display.vert","Display.frag" };

	unsigned int vao, vbo;
	glGenVertexArrays(1, &vao);
	glGenBuffers(1, &vbo);

	glBindVertexArray(vao);

	glBindBuffer(GL_ARRAY_BUFFER,vbo);
	glBufferData(GL_ARRAY_BUFFER, sizeof(g_vertices), g_vertices, GL_STATIC_DRAW);


	glVertexAttribPointer(0, 3, GL_FLOAT, GL_FALSE, sizeof(float)*stride_verts, (void*)0);
	glEnableVertexAttribArray(0);

	glBindVertexArray(0);

	while (!glfwWindowShouldClose(window)) {
		displayShader.use();
		displayShader.setVec2("uResolution",g_WIDTH, g_HEIGHT);

		glClearColor(1.0f, 0.0f, 0.0f, 1.0f);
		glClear(GL_COLOR_BUFFER_BIT);
		
		glBindVertexArray(vao);
		glDrawArrays(GL_TRIANGLES, 0, 6);
		glBindVertexArray(0);


		glfwPollEvents();
		glfwSwapBuffers(window);
	}

}

void framebuffer_size_callback(GLFWwindow* window, int width, int height) {
	glViewport(0, 0, width, height);
	g_WIDTH = width;
	g_HEIGHT = height;
}



