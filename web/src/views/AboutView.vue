<template>
  <div>
    <NavigationBar />
    <v-container class="py-16">
      <v-row>
        <v-col cols="12">
          <h1 class="text-h3 text-md-h2 text-center font-weight-bold mb-8">
            关于本指南
          </h1>
        </v-col>
        <v-col cols="12" md="8">
          <v-card variant="flat" class="bg-transparent">
            <v-card-title class="text-h5 mb-4">适用人群</v-card-title>
            <v-list>
              <v-list-item
                v-for="(item, index) in targetAudience"
                :key="index"
                class="px-0"
              >
                <template v-slot:prepend>
                  <v-icon icon="mdi-circle-small" color="primary"></v-icon>
                </template>
                <v-list-item-title>{{ item }}</v-list-item-title>
              </v-list-item>
            </v-list>
          </v-card>
        </v-col>
        <v-col cols="12" md="4">
          <v-card class="pa-4" variant="outlined">
            <blockquote class="text-h6 font-italic text-medium-emphasis">
              To live, to err, to fall, to triumph, to recreate life out of life
            </blockquote>
          </v-card>
        </v-col>
      </v-row>
    </v-container>
    <Footer />
  </div>
</template>

<script setup lang="ts">
import NavigationBar from '@/components/NavigationBar.vue'
import Footer from '@/components/Footer.vue'

const targetAudience = [
  '刚入学的大一新生',
  '对计算机科学感兴趣的同学',
  '希望系统学习CS基础知识的学生',
  '希望了解孩子学习情况的家长'
]
</script>
