<template>
  <div>
    <NavigationBar />
    <v-container class="py-16">
      <v-row justify="center">
        <v-col cols="12" md="8">
          <h1 class="text-h3 text-md-h2 text-center font-weight-bold mb-8">
            关于作者
          </h1>
          <v-card variant="flat" class="text-center">
            <v-card-text>
              <p class="text-body-1 mb-4">
                作者是西安电子科技大学2022级的一名本科生。感谢您的查阅，如有疑问或是建议，请在Github Repo中向我提出issue，或是通过邮箱与我联系，感谢您的支持。
              </p>
              <p class="text-body-1 mb-2">
                邮箱：
                <a href="mailto:KunxiangShen@outlook.com" class="text-primary text-decoration-none">
                  KunxiangShen@outlook.com
                </a>
              </p>
              <p class="text-body-1 mb-4">
                Github：
                <a
                  href="https://github.com/KeloShen/CS-Introduction-Guide"
                  target="_blank"
                  class="text-primary text-decoration-none"
                >
                  CS-Introduction-Guide
                </a>
              </p>
              <p class="text-body-1">
                如果这个网站对您有所帮助，烦请您在GitHub中对此项目点一个star，谢谢！
              </p>
            </v-card-text>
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
</script>
